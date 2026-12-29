## Samasya

**Batao ki kam score sorter ki wajah se hai ya un complaints ki wajah se jo log ab likhte hain.**

```text
Input
1
{"last": {"late": {"came": 100, "checked": 10, "right": 9}, "spilt": {"came": 100, "checked": 10, "right": 7}}, "now": {"late": {"came": 100, "checked": 10, "right": 9}, "spilt": {"came": 300, "checked": 30, "right": 21}}, "alarm": 3}

Output
{"last": 8000, "new_kinds": [], "now": 7500, "same_mix": 8000, "verdict": "mix"}
```

Dono kinds pehle jaise hi achhe hain, bas mushkil wali teen guna aayi. June ke mix par score ab bhi 80 hota.

## Samasya samjho

- `came` weight hai, `right / checked` quality hai. Check karne wale har kind ke 50 le sakte hain.
- Same-mix score sirf ek cheez badalta hai, quality.
- Kharab hua sorter aasaan mahine ke peeche chhup sakta hai, isliye wo sawaal pehle aata hai.

> **Note:** "mix" bahana nahi hai. Iska matlab hai ki mushkil kind par ab kaam banta hai: uske zyada examples, ya uske liye behtar instruction.

## Hal tak pahuncho

### Example 1: ek aasaan mahina

June mein 100 late 90 percent par aur 100 spilt 60 par, score 75. July mein 300 late 86 par aur 100 spilt 56 par, score 78.5. June ke mix par July 71 deta hai, yaani 4 point kam.

**Kyun ye example?** Seedha score badha jabki har ek kind giri.

### Brute force

Saare hisson ko ek denominator par lao aur cross multiply karke compare karo. 40 kinds par denominator mein karib sau digits hote hain; Python sah leta hai, par koi use padhna nahi chahta.

### Optimal

Ek function `score(mix, quality)` likho. Wo mix ka `came` guna quality ka sahi hissa jodta hai, jis kind ko quality nahi jaanti uske liye mix ke apne numbers leta hai, aur saare `came` se divide karta hai. Use teen baar call karo, exact compare karo, aur round bilkul ant mein.

## Code likho

Input padho, `why_it_fell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k) per case hai aur extra space O(k) hai.

Aam galti: Pehle seedha score dekhna aur na gira ho to ghar chale jaana. Theek aasaan mahine mein hi bigda hua sorter nazar nahi aata.

**Mix ko thaamo to sorter dikhta hai; sorter ko thaamo to mix dikhta hai.**
