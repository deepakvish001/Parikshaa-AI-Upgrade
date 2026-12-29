## Samasya

**Har minute tay karo ki naya version phail sakta hai, ruke ya wapas jaaye, use purane se mila kar.**

```text
Input
1
{"rules": {"window": 3, "enough": 20, "least": 3, "times": 2, "bad": 2, "good": 3, "ignore": ["declined"]}, "minutes": [[{"tries": 20, "errors": {}}, {"tries": 200, "errors": {"bank": 2}}], [{"tries": 20, "errors": {}}, {"tries": 200, "errors": {"bank": 2}}], [{"tries": 20, "errors": {}}, {"tries": 200, "errors": {"bank": 2}}], [{"tries": 20, "errors": {"printer": 5}}, {"tries": 200, "errors": {"bank": 2}}], [{"tries": 20, "errors": {"printer": 4}}, {"tries": 200, "errors": {"bank": 2}}], [{"tries": 20, "errors": {}}, {"tries": 200, "errors": {}}]]}

Output
["stay", "stay", "next", "stay", "go back", "go back"]
```

Teen achhe minutes ke baad jawab `"next"` hai. Nayi window phir 1% ke saamne 25% dikhati hai, aur uske agle minute mein 1% ke saamne 22.5%: lagataar do kharaab minutes.

## Samasya samjho

- Dono groups ka size alag hai, isliye sirf rates milaye ja sakte hain.
- `least` ek badkismat ticket ko release khatam karne nahi deta.
- Bahut kam tries wala minute kuch nahi batata, isliye wo koi ginti nahi badalta.

> **Note:** Wapas jaana safe taraf hai. Uske liye thode minutes chahiye, phailne ke liye kai.

## Hal tak pahuncho

### Example 1: dheema bank, phir kharaab printer driver

Window 1, times 2, bad 2. Minute 1: naya 10 mein 4, purana 100 mein 40: barabar, achha. Minute 2: naya 10 mein 3, purana 100 mein 10: 30%, 20% se zyada, kharaab. Minute 3: naya 10 mein 5, purana 100 mein 5: phir kharaab, `"go back"`.

**Kyun ye example?** Pehle minute mein purane group ke sabse zyada errors hain, phir bhi wo achha hai.

### Brute force

Saare minutes rakho aur har baar window phir se jodo. 150 minutes aur 30 ki window par ek case mein 4,500 rows hain, abhi bhi tez, par asli watch hafton chalti hai.

### Optimal

Window ko queue mein rakho, chaar chalte jod ke saath. Cross multiply se milao, chup purane group ko alag sambhalo. Phir do gintiyan badlo, aur `"next"` ke baad sab khaali karo.

## Code likho

Ek `Watch` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per minute, beside the kinds of errors hai aur extra space O(w) for a window of w minutes hai.

Aam galti: `"next"` ke baad purane minutes window mein chhod dena. Tab bees stations ka achha ateet agle sau stations ki mushkil chhupa deta hai.

**Poochho "abhi purane se bura hai?", sirf "bahut errors hain?" kabhi nahi.**
