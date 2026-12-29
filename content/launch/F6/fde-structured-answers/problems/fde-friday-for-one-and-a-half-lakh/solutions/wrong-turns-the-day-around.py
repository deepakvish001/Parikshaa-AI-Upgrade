import json
import re
from datetime import date, timedelta

MONTHS = "january february march april may june july august september october november december".split()
DAYS = "monday tuesday wednesday thursday friday saturday sunday".split()


UNITS = {None: 1, "k": 1000, "thousand": 1000, "lakh": 100000, "lac": 100000, "crore": 10000000}
MONEY = r"(?:₹|rs\.?|inr)?\s*([0-9]+(?:,[0-9]+)*)(?:\.([0-9]{1,2}))?\s*(k|thousand|lakh|lac|crore)?\s*(?:/-)?"
DAY = r"(?P<d>[0-9]{1,2})(?:st|nd|rd|th)?"
FORMS = [
    DAY + r" (?P<m>[a-z]+)(?: (?P<y>[0-9]{4}))?",
    r"(?P<m>[a-z]+) " + DAY + r"(?: (?P<y>[0-9]{4}))?",
    r"(?P<d>[0-9]{1,2})[/-](?P<m>[0-9]{1,2})(?:[/-](?P<y>[0-9]{4}))?",
    r"(?P<y>[0-9]{4})-(?P<m>[0-9]{2})-(?P<d>[0-9]{2})",
]


def place(word, names):
    """0 for the first name, 1 for the second, ...; None when the word is no name."""
    return next((i for i, name in enumerate(names) if word in (name, name[:3])), None)


def read_money(words):
    found = re.fullmatch(MONEY, words.lower().strip())
    if not found:
        return None
    whole, part, unit = found.groups()
    return (int(whole.replace(",", "")) * 100 + int((part or "").ljust(2, "0"))) * UNITS[unit]


def read_date(words, sent):
    text = " ".join(words.lower().replace(",", " ").split())
    if text in ("today", "tomorrow"):
        return sent + timedelta(days=int(text == "tomorrow"))
    weekday = place(text, DAYS)
    if weekday is not None:
        return sent + timedelta(days=(weekday - sent.weekday() - 1) % 7 + 1)
    found = next(filter(None, (re.fullmatch(form, text) for form in FORMS)), None)
    if not found:
        return None
    month = int(found["m"]) if found["m"].isdigit() else (place(found["m"], MONTHS) or 0) + 1
    if not found["m"].isdigit() and place(found["m"], MONTHS) is None:
        return None
    if month > 12:
        found = {"d": str(month), "y": found["y"]}
        month = int(re.split("[/-]", text)[0])
    years = [int(found["y"])] if found["y"] else range(sent.year, sent.year + 9)
    for year in years:
        try:
            day = date(year, month, int(found["d"]))
        except ValueError:
            continue
        if found["y"] or day >= sent:
            return day
    return None


def read_words(when, budget, sent_on):
    day = read_date(when or "", date.fromisoformat(sent_on))
    return {"date": day and day.isoformat(), "paise": read_money(budget or "")}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_words(case["when"], case["budget"], case["sent_on"]), sort_keys=True))


main()
