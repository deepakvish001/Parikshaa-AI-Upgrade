## Samasya

**Aise server se har reading copy karo jo lambe jawab chupchaap kaat deta hai, aur batao ki kahan ye bhi mumkin nahi tha.**

```text
Input
1
{"first": 1, "last": 4, "cap": 4, "archive": {"1": [30], "2": [12, 15], "3": [40, 41], "4": [7]}}

Output
{"asked": [[1, 4], [1, 2], [3, 4]], "noted": [], "rows": 6, "sorted": true, "sum": 145}
```

Sample 1 ke pehle jawab mein 4 rows hain, theek limit, isliye wo kaam nahi aata. Har aadha hissa 3 rows laata hai, kul 6.

## Samasya samjho

- `asked` ko tay kram mein hona hai: poora, pehla aadha, doosra aadha.
- `rows` aur `sum` dikhate hain ki kuch khoya nahi aur kuch do baar aaya nahi.
- `noted` imaandaar hissa hai: wo din jinhe koi poora nahi keh sakta.

> **Note:** Agar server gaon ke hisaab se bhi filter karta ho, to bhara hua din us tarah baanta jaa sakta hai.

## Hal tak pahuncho

### Example 1: paanch din, limit 4

Din 1 se 5 mein 0, 1, 0, 3, 2 rows hain. Poore jawab mein 4 rows hain, wo phenka jaata hai. Din 1 aur 2 se 1 row aati hai. Din 3 se 5 mein 5 hain, 4 aati hain, to period bant-ta hai: din 3 se 0, din 4 aur 5 phir bhare, phir din 4 se 3 aur din 5 se 2.

**Kyun ye example?** Shaant din ek hi baar mein aa jaate hain, aur sirf busy hissa chhota kat-ta hai.

### Brute force

Har din alag maango. Bhare dinon ko chhodkar ye bhi poora hai, par paanch saal ke shaant hafte ek purane server par 1,800 requests ban jaate hain.

### Optimal

Period maango. Limit se kam jawab rakho. Bhara jawab phenko aur dono aadhe hisse usi niyam se maango. Akela bhara din rakho aur note karo. Baantna rukta hai kyunki har hissa chhota hota jaata hai.

## Code likho

Input padho, `fetch_all` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) requests, each part is asked for once hai aur extra space O(n) rows and O(log d) open halves hai.

Aam galti: Ye sochna ki bhara jawab poora hai kyunki usmein aakhri din hai. Kataav usi din ki do readings ke beech ho sakta hai.

**Jo jawab theek limit jitna lamba hai wo abhi jawab nahi hai.**
