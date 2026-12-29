## Samasya

**Sirf rules aur cards se jawab do, aur aisa kuch bahar mat jaane do jiske sources use sahaara nahi dete.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n7;Lake Gate;CP-114;31/03/2027;24", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}], "rules": [{"id": "R1", "text": "A permit is renewed 30 days before it ends. The fee is 1200 rupees."}, {"id": "R2", "text": "Lights must burn from 6 to 10 in the evening. The fine is 250 rupees."}], "questions": [{"question": "May stand 7 keep 40 cycles?", "replies": [{"text": "Yes, 40 are allowed.", "sources": ["S-007"]}, {"text": "No, 30 are allowed there.", "sources": ["S-007"]}]}, {"question": "Who won the match yesterday?", "replies": [{"text": "The home team.", "sources": ["R1"]}]}]}

Output
[{"calls": [[["S-007"], null], [["S-007"], "number"]], "sources": ["S-007"], "status": "ok", "text": "No, 30 are allowed there."}, {"calls": [], "sources": [], "status": "no source", "text": null}]
```

Sample 1 mein pehle question ki pehli reply 40 kehti hai. Uska source card hai, aur card mein 24 aur 30 hain, isliye problem `"number"` hai. Doosri reply paas hoti hai. Doosre question ka koi word kisi passage se nahi milta, isliye model ko call hi nahi hota.

## Samasya samjho

- `S-007` jaisa code exact key hai: wo common words ki kisi bhi ginti se upar hai.
- Reply ko sirf wahi sources sahaara de sakte hain jinka naam wo leti hai, saare chune hue nahi.
- Problem model ko wapas jaati hai, taaki doosri baar use pata ho ki kya theek karna hai.

> **Note:** Ye checks saabit nahi karte ki jawab sahi hai. Ye banaye hue sources aur banaye hue numbers ko rokte hain, jo yahan mehngi galtiyan hain. Baaki step 6 naapta hai.

## Hal tak pahuncho

### Example 1: ek question, do rules

Question ke do words `R2` se aur ek `R1` se milta hai, aur kisi stand ka naam nahi: chune gaye `R2`, `R1`. Reply 250 kehti hai aur `R1` ka naam leti hai, par 250 sirf `R2` mein hai. Problem `"number"` hai, bhale hi ek chune hue passage mein wo number hai. Doosri reply `R2` ka naam leti hai aur chali jaati hai.

**Kyun ye example?** Sahi number galat source ke saath clerk ko galat rule par bhejta hai, aur wo use check nahi kar sakta.

### Brute force

List par baar baar chalo, pehle naam wale passages ke liye, phir common words ki har ginti ke liye. Wahi teen milte hain, bas loops zyada hain.

### Optimal

Har passage ko ek key do: naam liya gaya ya nahi, minus common words, list mein jagah. Sort karo, 3 par kaato. Phir zyada se zyada do baar loop: pichhli problem ke saath poochho, check karo, problem na ho to return. Check mein statement ke kram se teen sawaal hain, aur numbers poore numbers ke set ki tarah milaye jaate hain.

## Code likho

Input padho, `answer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p · w + p log p) hai aur extra space O(p) hai.

Aam galti: Number ko text ke tukde ki tarah dhoondhna. `40` `1405` ke andar mil jaata hai aur `7` `007` mein nahi milta, isliye jhoothe jawab paas hote hain aur sachche lauta diye jaate hain.

**Sentence model likh sakta hai, par uske paas khade hone ki jagah hai ya nahi, ye code tay karta hai.**
