## Samasya

**Kai buyers bina mutex aur bina zyada beche ek stock number se kaise len?**

```text
Input          Output
5 2            2 1
1 4 2          90
2 3 40 90 70
```

Sample 1 mein 5 boxes hain aur 2-2 wale chaar buyers. Do ko milta hai, ek box bachta hai, aur 90 sabse bada bill hai.

## Samasya samjho

- Ek line ke saare buyers ek saath aate hain aur same number maangte hain.
- Ek line ke bills kisi bhi order mein likhe jaayen, maximum wahi rehta hai.

> **Note:** `fetch_sub` mana nahi kar sakta, isliye akela wo stock ko zero se neeche jaane se nahi rok sakta.

## Hal tak pahuncho

### Example 1: ek fail hua exchange

Stock 7 hai aur do buyers ko 4 chahiye. Dono 7 padhte hain. Pehla 7 ko 3 se exchange karta hai aur safal hota hai. Doosra 7 ko 3 se badalna chahta hai, par counter mein 3 hai, to wo fail hota hai aur uska variable 3 ho jaata hai. Ab 3, 4 se chhota hai aur wo `false` return karta hai.

**Kyun ye example?** fail hua exchange hi doosre buyer ko purana number use karne se rokta hai.

### Brute force

Check aur subtract par mutex sahi hai, par ye us kaam ke liye lock hai jo ek machine instruction kar sakta hai.

### Optimal

`compare_exchange` nayi value tabhi likhta hai jab counter abhi bhi expected ke barabar ho, ek step mein. Warna failure batata hai aur current value de deta hai. To padho, faisla karo, likhne ki koshish karo, aur fail ho to phir faisla karo. Maximum bhi wahi loop hai: stored value tumse chhoti na ho to ruk jao.

## Code likho

Input padho, `takeIfEnough` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * k^2) hai aur extra space O(1) hai.

Aam galti: `load` se check karke phir `fetch_sub` call karna, ya exchange sirf ek baar try karna.

**Ek value dekh kar faisla karo, aur tabhi likho jab wo value abhi bhi wahi ho.**
