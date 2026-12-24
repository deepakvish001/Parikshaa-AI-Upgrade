## Samasya

**Har jode ke liye batao ki kis dosti ne unhe pehli baar joda aur tab group kitna bada hua.**

```text
Input   Output
5 4 3   3 4
1 2     2 2
3 4     4 5
2 4
4 5
1 3
3 4
1 5
```

Dostiyan 1 aur 2 do jode banati hain. Dosti 3 unhe chaar me milati hai, to 1 aur 3 ka jawab 3 4 hai. Members 3 aur 4 dosti 2 par hi linked the, jab group 2 ka tha.

## Samasya samjho

- Dostiyon ko input ke kram me 1 se number milta hai, bekaar wali ko bhi.
- Size linking dosti ke turant baad ka hai, aakhir ka nahi.
- Khud wale sawaal aur kabhi na judne wale jodon ke jawab tay hain.

> **Note:** Baad ki dostiyan group badha sakti hain, par ye nahi badal sakti ki do members pehli baar kab usme mile.

## Hal tak pahuncho

### Example 1: badhte group ke andar ek purana link

Dostiyan 2-3, phir 4-5, phir 3-5, phir 5-6. Members 2 aur 4 pehli baar teesri se linked hote hain, aur tab group me 4 members hain. Chauthi dosti use 5 ka karti hai par jawab waisa hi rehta hai.

**Kyun ye example?** Ye judne ke pal ko group ki aakhri haalat se alag karta hai.

### Brute force

Har sawaal ke liye dostiyan shuru se dobara chalao jab tak dono labels same na hon. Dono dasiyon hazaar hon to ye namumkin hai.

### Optimal

Ek forest banao. Chhote root ko bade ke neeche jodo aur paths kabhi compress mat karo, to har depth lagbhag 17 ke andar rehti hai. Naye link par dosti ka number aur mile group ka size likho. Sawaal par dono members se upar chalo, hamesha wo side badhao jiske agle link ka number chhota ho. Milne par aakhri chadha link dono jawab deta hai. Agar purani side par link hi nahi, to wo kabhi nahi judte.

## Code likho

Input padho, `firstLinked` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:day-two-people-got-linked-run]]

Time complexity O((m + p) · log n + n) hai aur extra space O(n) hai.

Aam galti: paths compress karna, jisse links par rakhe times mit jaate hain.

**Sirf union by size trees ko chhota rakhta hai aur unka itihaas bhi.**
