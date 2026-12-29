## Samasya

**Kisi bhi umar ki settings file ko aaj ke naamon tak lao, aur batao kya kiya.**

```text
Input
1
{"file": {"wait_seconds": 30, "lab_url": "10.3.0.4", "title": "Karur"}, "renames": [{"old": "wait_seconds", "new": "wait_ms", "times": 1000}, {"old": "lab_url", "new": "lab_address"}, {"old": "dark", "new": "night_mode"}]}

Output
{"notes": [{"new": "wait_ms", "old": "wait_seconds", "what": "moved"}, {"new": "lab_address", "old": "lab_url", "what": "moved"}], "settings": {"lab_address": "10.3.0.4", "title": "Karur", "wait_ms": 30000}}
```

30 second `wait_ms` mein 30000 bankar jaate hain, laboratory ka address waisa hi chala jaata hai, aur `title` ko koi nahi chhoota.

## Samasya samjho

- Rename settings ko waisa dekhta hai jaisi wo abhi hain, pichhle renames ke baad.
- `times` sirf purani value ke liye hai; nayi value pehle se nayi unit mein hai.
- `clash` wo note hai jo insaan ko padhna hai: file ki do lines alag baat kehti hain.

> **Note:** Purane naam program se tabhi hatao jab kisi hospital ke notes mein wo na aate hon.

## Hal tak pahuncho

### Example 1: ek chhote eye clinic ki file

`keep` 2 hai, `keep_hours` 50 hai. Renames hain `keep` se `keep_days`, aur `keep_days` se `keep_hours` times 24. Pehla 2 ko aage badhata hai. Doosre ko `keep_days` 2 milta hai, wo use 48 banata hai aur 50 se milata hai: clash, aur 50 rehta hai.

**Kyun ye example?** Clash isliye dikha kyunki doosre rename ke dekhne se pehle pehla lag chuka tha.

### Brute force

Renames ko chains mein jodo aur har chain par ek value aage le jao. Jawab wahi aata hai, par notes ko phir renames ke order mein sort karna padta hai.

### Optimal

File ki copy lo. Har rename ke liye, sabse purana pehle, purana naam `pop` karo, kaha ho to multiply karo, aur dekho naya naam hai ya nahi. Move karo, ya nayi value rakho aur `same` ya `clash` note karo.

## Code likho

Input padho, `bring_up_to_date` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f + r) per file, f settings and r renames hai aur extra space O(f + r) hai.

Aam galti: Purane naam original file mein dhoondhna. Phir version 2 ki file aadhe raaste ruk jaati hai, aise naam par jise aaj ka program nahi jaanta.

**Rename tab poora hota hai jab aakhri purani file chali jaaye, tab nahi jab code merge ho.**
