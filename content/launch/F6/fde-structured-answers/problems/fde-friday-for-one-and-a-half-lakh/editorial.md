## Problem

**Turn a few exact forms of dates and amounts into values, and say `None` to everything else.**

```text
Input                                                                           Output
2                                                                               {"date": "2027-01-01", "paise": 15000000}
{"when": "Friday", "budget": "1.5 lakh", "sent_on": "2026-12-29"}               {"date": "2027-03-03", "paise": 4500000}
{"when": "3rd March 2027", "budget": "Rs. 45,000/-", "sent_on": "2026-12-29"}
```

The weekday is counted from the day after the message. The amounts lose their commas and signs and become whole paise.

## Understand The Problem

- `sent_on` gives the missing year and the meaning of "tomorrow".
- `None` is a good result: the desk will ask one short question.
- The day comes first because the customers of this desk write it so.

> **Note:** Another desk may write the month first. Ask the customer which it is; the data alone cannot tell you when both numbers are below 13.

## Coming Up With The Solution

### Example 1: a message sent on 10 May 2027

"9 May" has passed this year, so it is 9 May 2028. "10 May" is today and counts. "Mon": 10 May 2027 is a Monday, so it is 17 May. "0.29 k" is 29 paise times 1,000, so 29,000 paise.

**Why this example?** It shows the two different borders: a date may be the same day, a weekday may not.

### Brute force

Write a table of all spellings of all days and walk through the calendar until the day comes. It is easy to trust, but it walks up to eight years for a 29 February.

### Optimal

First bring the text to a plain form. Then test the few forms, each against the whole text. For money take the digits before and after the point as whole numbers and multiply at the end. For a date without a year try the years upward until it exists and is not before the message.

## Writing The Solution

Read the input, call `read_words`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per case and the extra space is O(1).

Common mistake: Searching for a pattern inside the text. Then "40-50k" becomes 40 rupees, and nobody notices.

**Read exactly what you know, and ask about the rest.**
