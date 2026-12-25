## Samasya

**Teen regiments ke wo groups gino jinke gasht ke ilaakon me kam se kam ek kila common ho.**

```text
Input           Output
7               1
1 1 2 2 3 3
3 1 1 2 4 5 2
```

Kile 1 par regiments 1, 2 aur 3 gasht karti hain. Kile 2 aur 3 par sirf do do hain. To ek group hai.

## Samasya samjho

- Gasht ka ilaaka wo sabse chhota connected set hai jisme regiment ke saare kile hon.
- Wo doosri regiments ke kilon se guzar sakta hai.
- Group ek baar gina jaata hai, chaahe kai kile common hon.

> **Note:** Tree me teen connected sets ka common hissa bhi connected hota hai, agar wo khaali na ho.

## Hal tak pahuncho

### Example 1: andar andar ilaakon wali line

8 kilon ki line lo jinki regiments 1 2 3 4 4 1 2 3 hain. Ilaake 1-6, 2-7, 3-8 aur 4-5 hain. Kile 4 aur 5 chaaron ilaakon me hain. Kilon par trios jodne se 1 + 4 + 4 + 1 = 10 aata hai. Raaste 3-4, 4-5 aur 5-6 par 3, 4 aur 3 ilaake hain, to 1 + 4 + 1 = 6 ghatao. Jawab 4 hai.

**Kyun ye example?** Saare groups ke kai kile common hain, isliye sirf kilon par jodna zyada ginta hai.

### Brute force

Har ilaaka kila dar kila mark karo aur teen ke saare groups jaancho. 35000 lambe ilaakon me sirf mark karna hi ek billion se zyada steps leta hai.

### Optimal

Ek group ke common hisse me kile raaston se ek zyada hain. Isliye kilon par C(ginti, 3) ka jod, raaston par wahi jod ghatakar, har group ko ek baar ginta hai. Ginti ke liye regiment ke kilon ko walk ke kram me likho. Har kile par 1 jodo. List ke har do padosiyon ke milne ki jagah (lowest common ancestor) par 1 ghatao, aur ilaake ke sabse upar wale kile par bhi 1. Tab kile ke neeche ka jod uske upar wale raaste ki regiments ki ginti hai. Jinka sabse upar wala kila yahi hai wo alag se judti hain.

## Code likho

Input padho, `meetingTrios` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-regiments-one-shared-for-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: saare kilon par trios jodna aur bhool jaana ki kai common kilon wala group kai baar aata hai.

**Tree me kile minus raaste, connected hisse ko theek 1 bana deta hai.**
