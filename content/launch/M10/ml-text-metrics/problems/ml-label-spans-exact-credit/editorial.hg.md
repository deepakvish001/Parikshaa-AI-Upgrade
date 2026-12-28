## Samasya

**Sahi aur dhoonde hue tags ko spans mein badlo, sirf bilkul theek spans ko credit do, aur har type ka F, micro aur macro batao.**

```text
Input                              Output
1                                  1.000000 0.500000 0.800000 0.666667 0.800000 0.727273 0.766667
2 3
HOUSE STREET CITY
B-HOUSE B-STREET I-STREET B-CITY
B-HOUSE B-STREET O B-CITY
B-STREET O B-CITY I-CITY
I-STREET B-CITY B-CITY I-CITY
```

6 dhoonde hue spans mein se 4 bilkul theek hain aur asli 5 hain, isliye micro F 8/11 hai. Teen types ke paas 1, 0.5 aur 0.8 hain, unka mean 0.766667 hai.

## Samasya samjho

- Jis span ka ek sira galat ho wo do baar galat hai: ek dhoonda hua zyada, aur ek asli chhoota.
- Spans sirf ek hi address ke andar milaye jaate hain.
- Value -1 sirf absent type ka nishaan hai aur kisi mean mein nahi jaati.

> **Note:** Sahi tags ginna bahut achha dikhta, kyunki zyada tar words `O` hain aur har tool unhe sahi kar leta hai.

## Hal tak pahuncho

### Example 1: parcels ka ek hafta

CITY ke 10 asli spans, 10 dhoonde aur 8 sahi: F = 0.8. PIN ke 2 asli, 2 dhoonde aur 1 sahi: F = 0.5. Micro: 2 guna 9, divide 24 = 0.75. Macro: 0.8 aur 0.5 ka mean = 0.65.

**Kyun ye example?** Rare type hi kamzor hai, isliye macro wo dikkat dikhata hai jo micro lagbhag chhupa deta hai.

### Brute force

Har type ko har pehle aur aakhri word ke saath jaancho. 20,000 words ke address par har type ke liye siron ki 200 million jodiyan hain.

### Optimal

Tags par ek baar chalo. Agla tag khule span ka `I` na ho to use band karo, phir tag `O` na ho to naya kholo. Ant mein ek extra `O` aakhri span band kar deta hai. Har address ke triples sets mein daalo; dono ka common hissa hi sahi spans hain. Har type ki teen gintiyan baaki sab de deti hain.

## Code likho

Input padho, `span_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(words) hai aur extra space O(words) hai.

Aam galti: Span ko sirf `O` par band karna. Tab saath saath ki do cities ek ho jaati hain, aur do asli spans chhoot jaate hain.

**Pehle bilkul theek spans, phir har type ki gintiyan, aur ant mein mean.**
