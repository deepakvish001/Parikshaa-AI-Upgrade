## Samasya

**Desk ke commands chalao aur har ek ka jawab print karo.**

```text
Input       Output
6           OK
ADD 7 1 5   OK
ADD 9 2 3   5
BOOST 9 2   7
SERVE       9
SERVE       EMPTY
SERVE
```

Token 7 aur token 9 dono priority 5 par aate hain. 7 ko wo pehle mili, to pehle wahi serve hota hai, phir 9, phir kuch nahi bachta.

## Samasya samjho

- Boost se us priority ki line me nayi jagah milti hai.
- LEAVE sirf wahi tokens hatata hai jo is student ke abhi wait kar rahe hain.
- Gaya hua id wapas aa sakta hai.

> **Note:** Heap best item jaldi deta hai par beech wala delete nahi kar sakta. Isliye dead entries andar rehne do aur baad me check karo.

## Hal tak pahuncho

### Example 1: do token aur ek boost

Token 3 ko priority 1 aur token 4 ko priority 6 ke saath add karo. Token 3 ko 7 se boost karo, ab wo 8 hai. SERVE 3 deta hai, agla SERVE 4.

**Kyun ye example?** Isse dikhta hai ki token 3 ki priority 1 wali purani entry heap me padi rehti hai aur use ignore karna hai.

### Brute force

Ek list rakho aur har command par scan karo. 100000 commands aur hazaaron waiting tokens par ye billions of steps hai.

### Optimal

id se priority aur stamp ka hash map, (priority, stamp, id) ka max heap aur har student ki (id, birth) ki list rakho. ADD aur BOOST nayi entry daalte hain. SERVE tab tak pop karta hai jab tak entry zinda stamp se match na ho. LEAVE student ki list ek baar chal kar saaf karta hai, to har entry kul ek baar chalti hai.

## Code likho

Input padho, `run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:help-desk-token-service-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: stamp check na karna, ya student ki purani list entry se dobara add hua id delete ho jana.

**Heap se delete mat karo: entry ko bekaar karo aur skip karo.**
