## Samasya

**Tay karo ki judge akela notes mark kar sakta hai ya nahi, use recruiters ki aapasi sehmati ke saamne rakhkar.**

```text
Input
1
{"margin": 5, "least": 3, "notes": [{"people": {"Asha": "pass", "Binu": "pass", "Chitra": "pass"}, "judge": "pass"}, {"people": {"Asha": "pass", "Binu": "fail", "Chitra": "fail"}, "judge": "fail"}, {"people": {"Asha": "fail", "Binu": "fail", "Chitra": "fail"}, "judge": "fail"}, {"people": {"Asha": "pass", "Binu": "pass", "Chitra": "fail"}, "judge": "fail"}]}

Output
{"harsh": 1, "judge": 75, "lenient": 0, "one_word": 50, "people": 67, "used": 4, "verdict": "can stand in"}
```

Recruiters apne 67 percent jodon mein sehmat hain aur judge un se 75 percent mein, yaani wo ek aur colleague se bura nahi hai.

## Samasya samjho

- `people` wo upari seema hai jo judge se maangna theek hai.
- `one_word` neeche ki seema hai: jab lagbhag saare notes theek hon, to sirf pass bolne wala judge bhi bahut achha dikhta hai.
- `lenient` aur `harsh` batate hain ki judge ka prompt kis taraf theek karna hai.

> **Note:** Do logon ka sehmat na hona bhi khabar hai. `people` kam ho to rubric saaf nahi hai, aur use judge se pehle theek karna chahiye.

## Hal tak pahuncho

### Example 1: ek hafta jisme lagbhag sab pass hota hai

Das notes, har ek par do log, 20 mein se 19 marks pass, aur judge hamesha pass kehta hai. Judge 95 par, log 90 par aur ek word 95 par. Wo logon se aage hai aur phir bhi usne kuch nahi seekha.

**Kyun ye example?** Ye dikhata hai ki sirf logon se milana kaafi kyun nahi hai.

### Brute force

Saare jode likho, insaan ke saath insaan aur judge ke saath insaan, aur barabar wale gino. Chhah logon wala note 15 rows aur 6 rows deta hai, jo do chhoti ginti ke liye bahut kaagaz hai.

### Optimal

Har kaam ke note par `p` aur `f` gino. Barabar jode `p(p-1)/2 + f(f-1)/2` hain, judge ke sahi milaan `p` ya `f`, aur majority `n/2` se ek comparison. Sab jodo, teen fractions banao, aur tabhi faisla karo.

## Code likho

Input padho, `judge_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(notes · people) hai aur extra space O(1) hai.

Aam galti: Judge ko majority se milana par logon ko aapas mein. Majority akeli galtiyan chhupa deti hai, isliye dono numbers ek hi cheez nahi naapte.

**Wahi notes, usi tarah ke jode, exact values: tabhi dono numbers milaye ja sakte hain.**
