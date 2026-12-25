## Samasya

**Kaise pata karein ki order ki saari, kuch ya koi bhi dish poori nahi hai?**

```text
Input       Output
3           full
2 2 5 1 3   part
2 4 6 3 0   none
1 2 0
```

Order 1 mein 2 ki jagah 5 aur 1 ki jagah 3 hain, to full. Order 2 mein ek dish ki 3 mein se 0 plates hain, to part. Order 3 mein 2 mein se 0, to none.

## Samasya samjho

- Dish tab poori hai jab `have >= need`.
- Order mein ek bhi dish na ho, aisa ho sakta hai.

> **Note:** khaali order ka jawaab alag hai, wo full ka hissa nahi.

## Hal tak pahuncho

### Example 1: ek plate kam

Do dishes lo: 3 maangi aur 3 ready, phir 2 maangi aur 1 ready. Length 2 hai, to empty nahi. `every` doosri dish par ruk kar false kehta hai. `some` ko pehli dish mil jaati hai aur wo true kehta hai, to jawaab `part` hai.

**Kyun ye example?** isme ek theek barabar ginti hai aur ek kam.

### Brute force

Loop se poori dishes gino. Ginti length ke barabar ho to full, zero ho to none, baaki sab part. Ye chalta hai, par hamesha har dish padhta hai.

### Optimal

Ek dish ka test ek baar chhote function mein likho. `every` poochta hai ki kya saare items pass hote hain aur `some` ki kya kam se kam ek hota hai; dono jawaab pata chalte hi ruk jaate hain. Khaali array par `every` true kehta hai, kyunki koi item niyam nahi todta, isliye sabse pehle length check karni hai.

## Code likho

Input padho, `orderStatus` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total dishes) hai aur extra space O(1) hai.

Aam galti: length dekhe bina pehle `every` poochna, jisse khaali order full kehlaata hai.

**Khaali array `every` mein pass hota hai aur `some` mein fail.**
