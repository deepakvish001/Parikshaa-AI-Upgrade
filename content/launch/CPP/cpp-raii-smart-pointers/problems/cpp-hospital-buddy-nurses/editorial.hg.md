## Samasya

**Do nurses ek doosre ko zinda rakhe bina kaise jaanein?**

```text
Input      Output
2 6        1 1
join 1     2 2
join 2     1 2
pair 1 2   2 2
ask 1      0 1
leave 2    0 1
ask 1
```

Posts par rehte hue dono nurses zinda hain, aur `ask 1` ka jawab 2 hai. `leave 2` ke baad nurse 2 ka aakhri owner chala jaata hai, sirf ek nurse exist karti hai, aur jawab 0 hai.

## Samasya samjho

- Nurse ko sirf posts aur `onCall` own karne chahiye.
- `onCall` wali nurse post chhod chuki ho tab bhi exist karti hai, isliye uski buddy use dekhti hai.

> **Note:** doosra number cycle ko pakad leta hai: leak hui nurse ginti mein bani rehti hai.

## Hal tak pahuncho

### Example 1: buddy badalna

Nurses 1, 2 aur 3 teen posts leti hain, aur 1 aur 2 pair hoti hain. Ab `pair 3 1` chalta hai. Pehle nurse 3 ka purana link saaf hota hai (uska koi nahi), phir nurse 1 ka, jisse nurse 2 bhi saaf hoti hai. Phir 3 aur 1 ek doosre ko point karti hain. `ask 2` 0 deta hai aur `ask 1` 3.

**Kyun ye example?** naya pair sirf do naye links nahi likhta, peeche chhooti buddy ko bhi azaad karta hai.

### Brute force

Nurse id se buddy id ki table rakho aur har `ask` par us id ko saari posts aur `onCall` mein dhoondho. Ye dheema hai aur wahi kaam dohrata hai jo smart pointers pehle se jaante hain.

### Optimal

Agar `a` ke paas `b` ka `shared_ptr` ho aur `b` ke paas `a` ka, to kisi ka count zero nahi ho sakta: ye reference cycle hai aur memory kho jaati hai. `weak_ptr` link ginti mein nahi aata, isliye post aur `onCall` ke chhodte hi nurse mar jaati hai. Phir uski buddy ko `lock()` khaali pointer deta hai. Pair karne se pehle har nurse ki purani buddy ko lock karo, us buddy ka aur apna link reset karo, tabhi dono ko jodo.

## Code likho

Ek `Nurse` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: do naye links likh dena aur bhool jaana ki purani buddy abhi bhi yahan point kar rahi hai.

**Jo link sirf jaanta hai, own nahi karta, wo weak_ptr hona chahiye.**
