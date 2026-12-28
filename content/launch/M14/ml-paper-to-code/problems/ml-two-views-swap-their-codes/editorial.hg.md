## Samasya

**Do views ke liye balanced soft codes banao, baaki views se unhe predict karwao, aur loss aur prototypes ke liye uska gradient nikalo.**

```text
Input               Output
1                   0.65695024 0.34304976
2 2 2 2 0.5 0.5 1   0.66444199
3 4                 -0.12147168 -0.26647665
0 2                 0.12147168 0.26647665
4 3
0 1
2 0
0 5
```

View 1 ki table par ek round se photo 1 ka code 0.65695 aur 0.34305 aata hai. View 2 us code ko predict karta hai aur view 1, view 2 ke code ko; dono loss ka mean 0.66444199 hai. Gradient ki dono rows ulti hain, kyunki prediction aur code dono ka jod 1 hai.

## Samasya samjho

- Prototypes pehle scale hote hain aur photos aakhir mein, isliye code ka jod hamesha 1 hai.
- Doosre ke baad wale views sirf predict karte hain; unhe code nahi milta.
- Gradient codes ko diye hue numbers maanta hai.

> **Note:** Barabar hisson ke bina aasaan raasta ye hai ki har photo ek hi prototype par daal do: tab loss 0 ke paas hai aur kuch seekha nahi. Scaling ye raasta band karti hai.

## Hal tak pahuncho

### Example 1: do guna do ki table

Table 4, 1 / 2, 1 lo, 2 photos aur 2 prototypes ke saath. Columns ka jod 6 aur 2 hai; dono ko 1/2 par scale karne se 1/3, 1/4 / 1/6, 1/4 milta hai. Rows ka jod 7/12 aur 5/12 hai; 1/2 par scale karke 2 se guna karne par codes 4/7, 3/7 aur 2/5, 3/5 hain.

**Kyun ye example?** Photo 2 ka score prototype 1 par zyada tha, phir bhi uska code prototype 2 ko pasand karta hai, kyunki photo 1 pehle wale ko zyada chahti hai.

### Brute force

Views, photos, prototypes aur feature numbers par loop. Sabse bade batch mein sirf scores ke liye lagbhag 46 million guna lagte hain, seedhe Python ke liye bahut zyada.

### Optimal

log Q rakho. Column ko 1/K par scale karna uska log-sum-exp aur log K ghatana hai; row mein B ke saath wahi. Scores har view ke liye ek matrix product hain. Score ke liye loss ka slope (p - Q) bata tau hai; uska transpose guna unit features gradient deta hai. Ant mein 2(V - 1)B se divide karo.

## Code likho

Input padho, `swapped_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(V * B * K * D + T * B * K) hai aur extra space O(V * B * K) hai.

Aam galti: `exp(score / eps)` seedha nikalna. 0.001 par exponent 1000 tak jaata hai: infinity bata infinity koi number nahi. Table ki sirf sabse badi entry ghatane par bhi kuch columns poore 0 reh sakte hain.

**Log mein balance karo, codes badlo, aur differentiate karte samay unhe sthir rakho.**
