## Samasya

**Checks ko aise kram mein rakho ki messages ka poora sample sabse sasta pade.**

```text
Input
1
{"checks": [{"name": "orders", "paise": 40, "after": null}, {"name": "words", "paise": 1, "after": null}], "sample": [["words"], ["orders", "words"], [], ["words"]]}

Output
{"order": ["words", "orders"], "paise": 44}
```

`words` 1 paisa leta hai aur chaar mein se teen rokta hai, isliye 40 paise wala check ek hi baar chalta hai.

## Samasya samjho

- Checking ka nateeja har kram mein wahi hai. Sirf bill badalta hai, isliye is bachat se kisi ka nuksaan nahi.
- `after` ki wajah se kuch na rokne wala check bhi pehle aa sakta hai.
- Barabar bill ka faisla naam karte hain, taaki sabko wahi kram mile.

> **Note:** Kisi check mein badlaav ke baad phir se naapo. Garmiyon mein sahi kram barsaat mein galat ho sakta hai, jab doosre sawaal aate hain.

## Hal tak pahuncho

### Example 1: teen checks aur das messages

`a` (10 paise) aur `b` (11) wahi 5 messages rokte hain, `c` (30) 3 doosre. `a` ke baad paanch bache. Ab `b` 55 leta aur ek bhi nahi rokta. `c` 150 leta hai aur 2 chhodta hai, isliye ant mein `b` 22 ka hai. Kul 100 + 150 + 22 = 272. `b` doosra ho to 100 + 55 + 150 = 305.

**Kyun ye example?** Akele naapo to `b` lagbhag `a` jitna achha dikhta hai, phir bhi uski jagah ant mein hai.

### Brute force

Saare kram try karo aur har message ka kharcha jodo. 8 checks par har case mein 40,320 kram hain, 200 ke sample ke liye bahut zyada.

### Optimal

Raaste mein bache messages sirf chal chuke checks ke set par depend karte hain. Isliye 256 sets mein se har ek ke liye sabse sasta ant nikalo: agle check ka daam guna bache messages, plus bade set ka best. Pehle kharcha milao, phir naam.

## Code likho

Input padho, `best_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(2^k · (k + m)) for k checks and m messages hai aur extra space O(2^k · k) hai.

Aam galti: Har kadam par sabse achha agla check lena. Jo check kuch nahi rokta wo kabhi achha nahi dikhta, chahe sabse achha uske peeche khada ho.

**Kram nahi, set yaad rakho.**
