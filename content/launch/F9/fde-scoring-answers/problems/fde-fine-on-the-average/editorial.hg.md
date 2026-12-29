## Samasya

**Har kind ka score dikhao, kamzor aur bina test wali kinds ke naam do, aur sach mein aane wale resumes ke liye mean nikalo.**

```text
Input
1
{"least": 2, "gap": 20, "real": {"pdf": 50, "photo": 150}, "results": [{"kind": "pdf", "right": true}, {"kind": "pdf", "right": true}, {"kind": "pdf", "right": true}, {"kind": "photo", "right": true}, {"kind": "photo", "right": false}]}

Output
{"all": 80, "kinds": {"pdf": 100, "photo": 50}, "real_life": 63, "too_few": [], "weak": ["photo"]}
```

Poora 80 hai, photos 50 par hain, aur pichhle mahine ke resumes ke saath sirf 62.5 ki ummeed hai, yaani 63.

## Samasya samjho

- `all` is par tika hai ki test set kisne chuna; `real_life` customer ke mahine par.
- `too_few` bura mark nahi hai. Ye un examples ki list hai jo jama karne hain.
- Jis kind ka koi result nahi uska koi share nahi, isliye wo na sahi hai na galat.

> **Note:** Report mein likho ki `real_life` kitne asli resumes chhod deta hai. Agar aadhe bina test wali kind ke hain, to number kam hi batata hai.

## Hal tak pahuncho

### Example 1: das results ka set, teen kinds

PDF 6 mein se 6, scan 3 mein se 1, photo 1 mein se 0, `least` 2, `gap` 20. All 70 hai. Scan 33 par hai, yaani weak. Photo ka ek result hai, wo too_few mein jaata hai. 10 PDF aur 90 scans ke saath real life 40 hai.

**Kyun ye example?** Mazboot, kamzor aur kam results wali kinds ek saath dikhti hain.

### Brute force

Har kind ke liye saare results dobara dekho aur poore numbers ke products milao. Ye exact hai, par lambe products padhna mushkil hai aur galti aasaan.

### Optimal

Ek baar mein har kind ke results aur sahi results gino. Share fractions mein rakho, to weak ka check aur weighted sum exact hain. `too_few` ke liye kinds test set aur asli mahina, dono se lo.

## Code likho

Input padho, `score_by_kind` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(results + kinds) hai aur extra space O(kinds) hai.

Aam galti: Round kiye hue percents milana. 67 aur 57 mein 10 points dikhte hain, jabki asli doori 9.5 hai, aur achhi kind weak keh di jaati hai.

**Mean kinds ko chhupa deta hai, aur tumhare test set ki kinds customer ke inbox ki kinds nahi hain.**
