## Samasya

**Log ek baar padho, Naina ki table aur coin wale twin ki table badlo, aur twins ki tables aur Naina ki zyada umeed batao.**

```text
Input         Output
1             0.000000 2.000000 0.000000 2.000000 1.750000
3 2 5         4.000000 -2.000000 4.000000 0.000000 2.000000
0.5 0.5       0.000000 0.000000 0.000000 0.000000 0.000000
1 0 8 -1 0
1 0 8 -1 1
0 1 2 1 0
1 1 -4 -1 0
0 1 2 1 1
```

Gufa 0 mein twins ki dono notebooks mein 2 hai, isliye average 2 hai. Naina ke paas wahan 3.75 hai, gap 1.75.

## Samasya samjho

- Ek row Naina ki table aur theek ek twin ki table badalti hai.
- Doosre twin ki table sirf padhi jaati hai, ek jagah par.
- `-1` ka matlab hai aage kuch nahi, wo gufa nahi hai.

> **Note:** Twins thoda kam bhi nikal sakte hain, kyunki jo rassi ek ke liye best hai wo sach mein best ho zaroori nahi. Yahan kam hona kam nuksaan karta hai, kyunki koi luck ke peeche nahi bhaagta.

## Hal tak pahuncho

### Example 1: ek row jahan twins sehmat nahi

Gufa 1 mein Aman ke paas 9 aur 3 hain, Bela ke paas 2 aur 5. Coin 0 hai, sona 1 hai, $\gamma$ 1 hai. Aman rassi 0 chunta hai. Bela uski keemat 2 batati hai, to target 3 hai. Apni keemat se target 10 hota, aur Bela ki best rassi se 6.

**Kyun ye example?** Teeno numbers alag hain, isliye niyam ko galat padhne ka har tareeka turant dikh jaata hai.

### Brute force

Scores dictionaries mein rakho aur har row ke liye agli gufa ki saari rassiyan dekho. Kharch `n` guna `A` hai, lagbhag 200,000 steps, jo theek hai.

### Optimal

Twins ko `(2, S, A)` shape ke ek array mein rakho. Har row mein index `c` seekhta aur chunta hai, aur `1 - c` chuni rassi ki keemat deta hai. Naina ki table uske apne maximum se badlo. Player bahar ho to aage wala hissa chhod do. Ant mein twins ki tables ka average lo aur uske baad hi rassiyon par maximum.

## Code likho

Input padho, `twin_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n A) hai aur extra space O(S A) hai.

Aam galti: Doosri notebook ka sabse bada score le lena. Tab doosra twin hi chunta bhi hai aur keemat bhi batata hai, aur scores phir se zyada aate hain.

**Jin lucky numbers ne move chuna, unhe hi uska judge mat banne do.**
