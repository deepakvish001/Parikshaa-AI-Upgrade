## Samasya

**Sadkein khulti-band hoti hain; team ke chakkar ka k-va gaon batao.**

```text
Input     Output
5 6       4
1 1 2 2   3
2 3       5
1 2
2 2
1 4
1 2
2 3
```

Saari sadkein khuli hon to chakkar 1, 2, 4, 5, 3 hai. 2 ke upar ki sadak band karne se 2, 4, 5 saath chhupte hain. Baad me sirf 4 chhupa rehta hai, to teesra padaav 5 hai.

## Samasya samjho

- Sadak band karne se peechhe ka sab kuch chhupta hai, sirf ek gaon nahi.
- Band sadak ke peechhe ki sadak bhi band ya khul sakti hai; ye baad me matter karta hai.
- `-1` ka matlab chakkar k se chhota hai.

> **Note:** Band sadkein ek doosre ke andar ho sakti hain, isliye har gaon ka ek mark kaafi nahi.

## Hal tak pahuncho

### Example 1: ek line par do band sadkein

Line 1, 2, 3, 4 lo. 3 ke upar ki sadak band karo, phir 2 ke upar ki. Chakkar sirf 1 hai. 2 wali sadak phir kholo. Chakkar 1, 2 hai, kyunki 3 wali sadak ab bhi band hai.

**Kyun ye example?** Ek sadak kholne se doosri ka asar mitna nahi chahiye.

### Brute force

Har sawaal par tree dobara chalo. 50000 gaon aur 40000 events par karib 2 billion steps.

### Optimal

Saari sadkein khuli maan kar chakkar fix karo. Ab har sadak uska ek lagataar block chhupati hai. Har position ko ek number do: kitni band sadkein use dhak rahi hain. Band karne par block me 1 jodo, kholne par 1 ghatao. Gaon aaj ke chakkar me tabhi hai jab uska number 0 ho. Gaon 1 kabhi nahi dhakta, to poori array ka minimum hamesha 0 hai. Segment tree ke har node me minimum aur uski ginti rakho. k-th zero ke liye baayen jao agar baayen bachche me kam se kam k zero hain, warna unhe ghata kar daayen jao.

## Code likho

Input padho, `campStops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:health-camp-walk-kth-village-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: sadak khulne par block ko khula set kar dena, jisse andar ki band sadkein bhool jaati hain.

**Overlapping switches me cover gino, aur minimum tak pahunchne wali positions gino.**
