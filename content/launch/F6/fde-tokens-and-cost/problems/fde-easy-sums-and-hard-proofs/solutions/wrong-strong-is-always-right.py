import json


class Models:
    """Plays the two models and the check from the case's own data, and counts the calls."""

    def __init__(self, questions):
        self.data = {q["id"]: q for q in questions}
        self.cheap_calls = self.strong_calls = 0

    def cheap(self, question):
        self.cheap_calls += 1
        return self.data[question["id"]]["cheap"]

    def strong(self, question):
        self.strong_calls += 1
        return self.data[question["id"]]["strong"]

    def check(self, question, answer):
        return answer is not None and answer == self.data[question["id"]]["right"]


def solve_all(questions, cheap, strong, check, cheap_cost, strong_cost, trial):
    tried, passed, results = {}, {}, []
    for q in questions:
        topic = q["topic"]
        n, ok = tried.get(topic, 0), passed.get(topic, 0)
        if n < trial or cheap_cost * n < strong_cost * ok:
            answer = cheap(q)
            tried[topic] = n + 1
            if check(q, answer):
                passed[topic] = ok + 1
                results.append({"id": q["id"], "by": "cheap", "answer": answer})
                continue
        answer = strong(q)
        if answer is not None:
            results.append({"id": q["id"], "by": "strong", "answer": answer})
        else:
            results.append({"id": q["id"], "by": "teacher", "answer": None})
    return results


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        m = Models(c["questions"])
        asked = [{"id": q["id"], "topic": q["topic"]} for q in c["questions"]]
        results = solve_all(asked, m.cheap, m.strong, m.check, c["cheap_cost"], c["strong_cost"], c["trial"])
        spent = m.cheap_calls * c["cheap_cost"] + m.strong_calls * c["strong_cost"]
        print(json.dumps({"results": results, "cheap_calls": m.cheap_calls, "strong_calls": m.strong_calls, "spent": spent}, sort_keys=True))


main()
