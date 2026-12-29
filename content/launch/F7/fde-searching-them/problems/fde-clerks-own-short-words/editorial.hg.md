## Samasya

**Letters ki jagah clerks ki list ke matlab milao, aur har matlab ko ek baar gino.**

```text
Input
2
{"circulars": [{"id": "PEN-014", "date": "2026-04-01", "text": "Pension forms are at the school."}, {"id": "RAT-005", "date": "2025-06-30", "text": "The final instalment for every below poverty line family."}, {"id": "RAT-009", "date": "2026-04-01", "text": "Below poverty line: who is on the list."}], "groups": [["below poverty line", "bpl", "yellow card"], ["instalment", "kist"]], "skip": ["the", "for"], "question": "kist for the BPL", "k": 5}
{"circulars": [{"id": "PEN-014", "date": "2026-04-01", "text": "Pension forms are at the school."}], "groups": [], "skip": ["the", "for"], "question": "for the", "k": 1}

Output
[["RAT-005", 2], ["RAT-009", 1]]
[]
```

`kist for the BPL` do groups ban jaata hai. RAT-005 mein dono ka ek ek phrase hai, RAT-009 mein ek ka, aur PEN-014 mein kisi ka nahi.

## Samasya samjho

- Group ek hi cheez hai, uska koi bhi phrase type ya print hua ho.
- Sabse lamba phrase pehle padha jaata hai: `ration card` ka matlab `ration` aur `card` nahi hai.
- Circular ke text mein jo bhi phrase khada hai wo gina jaata hai; sabse lambe wala niyam sirf question ke liye hai.

> **Note:** Ye list aisi file mein rakho jise clerks khud sudhaar saken. Naye short forms har mahine aate hain, aur ek office ke apne words koi model nahi jaanta.

## Hal tak pahuncho

### Example 1: question `new oap kist`, `skip` = `new`

`new` skip hota hai, `oap` se pension ka group milta hai, `kist` se instalment ka. May ka circular jo `old age pension` aur `oap` kehta hai, use 1 milta hai. January wala jisme `old age pension` aur `instalment` hain, use 2 milta hai aur wo jeetta hai, jabki purana hai.

**Kyun ye example?** Ye dikhata hai ki ek matlab ko dohrana do matlab ko nahi hara sakta.

### Brute force

Question ke aage se sabse lamba milne wala phrase string ki tarah kaato, phir har phrase ko dono taraf space ke saath har text mein dhoondho. Saaf aur sahi, par har text har phrase ke liye padha jaata hai.

### Optimal

Saare phrases ek dict mein rakho jo group ka number deta hai. Question ko sabse lambi koshish pehle karke padho. Har text ke 1 se 4 words ke tukdon ke group numbers ikattha karo, aur gino ki dono sets mein kya common hai.

## Code likho

Input padho, `search` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(W) per case with W words in all, plus the sorting hai aur extra space O(W) hai.

Aam galti: Saare synonyms question mein chipka dena. Phir jo circular card ke saare naam ginata hai wo jawab dene wale ko hara deta hai.

**Synonyms cheez ko dhoondhna aasaan karte hain; unhe use bhaari nahi banana chahiye.**
