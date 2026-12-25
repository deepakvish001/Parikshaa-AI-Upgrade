## Samasya

**Row ko copy kiye bina aakhri seat se har k-vi seat ki list kaise banate hain?**

```text
Input            Output
2                3 15 13 11
5 2              2 10 7
11 12 13 14 15
4 3
7 8 9 10
```

Row mein seats 1 se 5 hain aur k hai 2. Usher seat 5 se shuru karta hai, 3 par koodta hai aur phir 1 par, to tickets 15, 13 aur 11 hain. 1 se chhota seat number hota nahi, isliye wo ruk jaata hai.

## Samasya samjho

- Walk hamesha aakhri seat se shuru hoti hai, `k` kuch bhi ho.
- Seat 1 tabhi aati hai jab `n - 1`, `k` ka multiple ho.

> **Note:** dono baaton ka order zaroori hai: pehle tay karo kahan se shuru karna hai, phir kitna koodna hai.

## Hal tak pahuncho

### Example 1: aath seats, teen ke jump

Seats mein 1 se 8 hain aur k = 3. Slice index 7 se shuru hota hai, phir 4, phir 1. Values 8, 5 aur 2 hain. Agla index -2 hota, jo row ke aage hai, isliye slice khatam. Dhyan do ki seat 1 list mein nahi hai.

**Kyun ye example?** isse dikhta hai ki walk ka pehli seat par khatam hona zaroori nahi.

### Brute force

Ek loop index n - 1 se shuru karke value append kare, k ghataye aur index negative na hone tak chale. Numbers sahi aate hain, par ye nayi list banata hai, to wo array ka view nahi hai.

### Optimal

NumPy slice start:stop:step se likha jaata hai. Negative step peeche ki taraf chalta hai, aur start aur stop khali hon to NumPy dono sire khud chun leta hai. Isliye `seats[::-k]` hi poora answer hai. Basic slice kabhi copy nahi karta: wo sirf yaad rakhta hai ki kahan se shuru karna hai aur kitna koodna hai, isliye kisi bhi length par bahut kam time lagta hai, aur usme likhne se seats badal jaati.

## Code likho

Input padho, `back_seats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: pehle `seats[::k]` slice karna aur baad mein ulta karna; wo ginti aage se hoti hai aur doosri seats chunti hai.

**Peeche se chalna ho to minus sign step par lagao aur sire NumPy ko dhoondhne do.**
