## Samasya

**Batao ki helper kitna achchha hai, aise numbers mein jin par Meenal bharosa kar sake, aur is list ke saath ki kya theek karna hai.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n7;Lake Gate;CP-114;31/03/2027;24", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}], "rules": [{"id": "R1", "text": "Lights must burn from 6 to 10 in the evening. The fine is 250 rupees."}], "golden": [{"id": "G1", "kind": "rule", "question": "What is the fine for no lights?", "want": [["250"], ["fine", "penalty"]], "source": ["R1"], "replies": [{"text": "The fine is 250 rupees.", "sources": ["R1"]}]}, {"id": "G2", "kind": "refuse", "question": "What is the fine for a car?", "want": null, "source": [], "replies": [{"text": "", "sources": []}, {"text": "", "sources": []}, {"text": "", "sources": []}, {"text": "", "sources": []}, {"text": "The fine is 250 rupees.", "sources": ["R1"]}]}], "before": {"G1": true, "G2": false}}

Output
{"failed": {"G2": "answered"}, "kinds": {"refuse": [0, 1], "rule": [1, 1]}, "percent": 50, "shaky": ["G2"], "worse": []}
```

Sample 1 mein `G1` teeno baar pass hota hai. `G2` ka jawab nahi dena tha, par teesra run jawab de deta hai. Isliye `G2` `"answered"` ke saath fail hai, aur shaky bhi, kyunki uske teen mein se do jawab sahi the.

## Samasya samjho

- `failed` mein pehli galti hai, taaki pata ho kahan se shuru karna hai.
- `shaky` koi teesri haalat nahi hai: ye questions bhi fail hain.
- `worse` ke liye pichhle hafte ka result chahiye. Uske bina behtar total ek nayi galti chhupa sakta hai.

> **Note:** Clerks kuch naya poochhein to use set mein jodo. Sahi kya hai ye Meenal tay karti hai, na model na tum.

## Hal tak pahuncho

### Example 1: teen questions ka set

Do questions pass hain, ek teen mein se ek run mein 500 ki jagah 50 deta hai. Kinds `[2, 2]` aur `[0, 1]` kehte hain, aur 3 mein se 2 yaani 66 percent. Agar `50` ko text ke tukde ki tarah dhoondhte, to 500 wala jawab us question ko bhi khush kar deta jise 50 chahiye.

**Kyun ye example?** Ek hissa aur ek phrase, dono mein rounding aur poore words dikh jaate hain.

### Brute force

Pehle sab poochho aur marks ki table rakho, phir har result apne loop se table se nikalo. Tez version ko check karne ka ye achchha tareeka hai, par table par kai baar chalta hai.

### Optimal

Har item ke liye teen baar poochho aur har jawab ko turant jaancho. Teen faislon ki list se sab milta hai: galti nahi to pass, pehli galti `failed` mein, ek ya do galtiyan to shaky. Chalte chalte kind ke hisaab se gino. Ant mein percent poore numbers ki division hai.

## Code likho

Input padho, `score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · w) hai aur extra space O(q) hai.

Aam galti: Calls bachane ke liye pehle galat jawab par ruk jaana. Tab kisi ko pata nahi chalta ki question hamesha galat hai ya kabhi kabhi, aur dono ka ilaaj alag hai.

**Kai baar poochho, kind ke hisaab se gino, aur 100 tak kabhi upar round mat karo.**
