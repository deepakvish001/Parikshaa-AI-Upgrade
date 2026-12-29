## Samasya

**Har slip ko centre se office tak aise pahunchao ki ant me dono totals barabar hon, chahe kuch bhi khoye, dohraaye ya phir se shuru ho.**

```text
Input             Output
7                 waiting 2
milk s1 ramu 5    ramu 9 9
milk s2 geeta 8   waiting 0
milk s3 ramu 4    ramu 9 9
round 1xr
show ramu
round 2
show ramu
```

`s3` pahunch gayi hai par uski receipt nahi. Centre ye nahi jaan sakta, isliye wo `s3` phir bhejta hai, aur office ko dekhna hai ki wo purani hai.

## Samasya samjho

- Receipt na aane ke 2 kaaran ho sakte hain: slip khoyi, ya receipt khoyi. Centre unme fark nahi kar sakta.
- Isliye centre kam ke bajaye zyada baar bhejta hai, aur office repeats ko alag karta hai.
- Line ko kuch yaad rakhne ki zaroorat nahi. Saare vaade 2 disks par tike hain.

> **Note:** Receipt kehti hai "ye meri disk par surakshit hai", isliye wo save ke baad hi ja sakti hai.

## Hal tak pahuncho

### Example 1: 2 saves ke beech crash

Maan lo centre pehle total save karta hai aur ruki hui slip uske baad. Ramu `s1` me 6 litres laata hai. Total save hota hai, aur server band ho jaata hai. Clerk `s1` phir enter karta hai, centre ko wo dekhi hui milti hai aur wo kuch nahi karta. Centre 6 kehta hai, office hamesha 0 kahega.

**Kyun ye example?** 2 saves ka kram badalne se galti sirf doosri jagah chali jaati hai.

### Brute force

Ek hi program me slips ke sets rakho. Isse dikhta hai ki totals kya hone chahiye, par asal me koi common program nahi hota: sirf 2 disks aur ek kharab line.

### Optimal

Centre par ek save me slip ka nishaan, naya total aur lambi hui waiting list (outbox) hoti hai. Receipt slip ko list se hataati hai. Office par ek save me nishaan (inbox) aur naya total hota hai. Jaani hui slip kuch nahi badalti, par use bhi receipt milti hai.

## Code likho

Ek `Centre` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w) per call for w waiting slips hai aur extra space O(q) hai.

Aam galti: Jaani hui slip ko receipt na dena. Tab centre use hamesha bhejta rehta hai, kyunki khone wali to pehli receipt hi thi.

**Pakka hone tak bhejo, id se gino, aur har asar ko uske note ke saath save karo.**
