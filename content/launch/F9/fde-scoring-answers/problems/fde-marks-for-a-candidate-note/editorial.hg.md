## Samasya

**Zubin ki marks wali sheet ko note ke ek sahi number mein badlo.**

```text
Input
1
{"rubric": {"lines": [{"id": "facts", "weight": 3, "out_of": 2, "must": true}, {"id": "short", "weight": 1, "out_of": 4, "must": false}], "faults": {"age": 10}, "cap": 40}, "notes": [{"marks": {"facts": 2, "short": 1}, "faults": []}, {"marks": {"facts": 2, "short": 1}, "faults": ["age"]}, {"marks": {"facts": 1}, "faults": []}]}

Output
[{"score": 81, "unmarked": []}, {"score": 71, "unmarked": []}, {"score": null, "unmarked": ["short"]}]
```

Pehla note 4 weights mein se 3.25 kamaata hai, doosre ke umar likhne par 10 points kat-te hain, aur teesre mein ek mark nahi hai.

## Samasya samjho

- Bada `weight` line ko zyada zaroori banata hai, bada `out_of` sirf uske kadam baareek karta hai.
- `cap` rokta hai ki galat baat wala sundar note achha score na le jaaye.
- `unmarked` Zubin ko batata hai ki unhe abhi kya padhna baaki hai.

> **Note:** Kadmon ka kram customer ke saath tay karo aur likh lo. Cap faults se pehle aaye to unhi marks se doosra number nikalta hai.

## Hal tak pahuncho

### Example 1: ek fresher jiska koi notice period nahi hai

Lines: facts weight 2, notice weight 2, short weight 1. Marks: poora, `na`, zero. Bacha hua weight 3 hai aur 2 kamaaye: 66.7, yaani 67. `na` ko zero maante to 40 hota.

**Kyun ye example?** Ye dikhata hai ki ek sawaal jo lagta hi nahi, kitna mehnga pad sakta hai.

### Brute force

Saare marks 2520 hisson ke ek scale par rakho, taaki ant se pehle kuch divide na karna pade. In sabse bade marks ke liye chalta hai, par 11 mein se wali ek line ise tod degi.

### Optimal

Pehle bina mark wali lines dhoondho. Phir poochhi gayi lines rakho, unke weights aur exact kamaaye hisse jodo, aur faults, cap, zero aur rounding likhe hue kram mein karo. Har line kuch hi baar dekhi jaati hai.

## Code likho

Input padho, `note_score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(lines) hai aur extra space O(lines) hai.

Aam galti: "na" ko 0 padhna. Tab score candidate ki situation ko saza deta hai, note ko nahi.

**Tay karo ki har tarah ke khaali ka kya matlab hai, exact raho, aur ek hi baar round karo.**
