## Samasya

**1 se n ka wo sabse chhota route batao jo n se ulta padhne par sabse chhota ho.**

```text
Input   Output
6 6     3
1 2     1 3 4 6
1 3
2 5
3 4
5 6
4 6
```

1 2 5 6 aur 1 3 4 6 dono me 3 rides hain. Ulta padho to 6 5 2 1 aur 6 4 3 1. Pehle fark par doosra chhota hai.

## Samasya samjho

- Sirf sabse kam rides wale routes muqable me hain.
- Unhe island n se island 1 ki taraf milaaya jaata hai.
- Route phir bhi 1 se n tak print hota hai.

> **Note:** Shuru se milaane par alag route milta hai. Sample me wo 1 2 5 6 chunta.

## Hal tak pahuncho

### Example 1: lighthouse me do raaste

Ferries 1-3, 3-5, 1-4, 4-2 aur 2-5, n = 5 lo. Island 5, 3 ke through 2 rides par hai, par 4 aur 2 ke through 3 rides par. Sirf pehla ginta hai, to route 1 3 5, chahe 2, 3 se chhota ho.

**Kyun ye example?** Chhota island number kabhi lambe route ko theek nahi bana sakta.

### Brute force

Saari ferries baar baar padhkar ride ginti nikaalo, phir har peeche ke step par poori list dhoondho. Lambi chain par ye billions steps hain.

### Optimal

Island 1 se queue search chalao. Island x se theek pehle y tabhi aa sakta hai jab dono me ferry ho aur y ek ride paas ho. Aisa har y shortest route par hai, to sabse chhota lo aur y se dohrao. Har padosi list ek baar padhi jaati hai. Aakhir me route ulta karo.

## Code likho

Input padho, `bookRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ferry-route-smallest-from-the-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: island 1 se aage chhote islands chunna, ya queue ka pehla mila parent rakhna.

**Path us sire se banao jahan se tulna shuru hoti hai.**
