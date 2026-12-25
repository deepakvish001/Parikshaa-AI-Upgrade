## Samasya

**Kisi bhi order mein aaye threads ek tay order mein kaise kaam karein?**

```text
Input   Output
1       10 20 30
3
2 30
0 10
1 20
```

Threads pos 2, 0, 1 ke order mein aate hain. Pos 2 sota hai, pos 0 turant bolta hai, phir pos 1 aur phir pos 2, isliye rolls 10 20 30 hain.

## Samasya samjho

- `pos` bolne ke order mein jagah hai, aane ka order nahi.
- Soya thread bina wajah bhi jaag sakta hai.
- Kai threads ek hi condition variable par sote hain.

> **Note:** jaagna sirf ishaara hai ki shayad kuch badla ho; condition dobara check karni padti hai.

## Hal tak pahuncho

### Example 1: jaldi jagaya gaya student

Turn 0 hai. pos 2 wala aata hai, dekhta hai ki turn 2 nahi aur so jaata hai. Turn abhi 0 hi hai aur koi use jaga deta hai. Predicate ke saath wo dekhta hai, false paata hai aur phir so jaata hai. Sirf `if` hota to wo turant mike par pahunch jaata.

**Kyun ye example?** isse dikhta hai ki check loop mein kyun hona chahiye.

### Brute force

Ek loop jo lock le, `turn` dekhe aur chhod de, sahi hai, par wait karta thread bekaar mein processor ka time jalata hai.

### Optimal

`turn` ko mutex ke andar rakho. `wait(lock, [&]{ return turn == pos; })` chalao: wo check karta hai, lock chhod kar sota hai, aur har baar jaagne par phir check karta hai. Return par lock aapke paas hai aur baari aapki. Bolo, `turn` badhao, aur `notify_all` karo, kyunki agla sleeper aap chun nahi sakte.

## Code likho

Ek `Assembly` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) wake-ups hai aur extra space O(1) hai.

Aam galti: yahan `notify_one`: wo galat student ko jaga sakta hai, jo phir so jaata hai aur sahi wala kabhi nahi jaagta.

**Condition ka wait karo, sirf jaagne par bharosa mat karo.**
