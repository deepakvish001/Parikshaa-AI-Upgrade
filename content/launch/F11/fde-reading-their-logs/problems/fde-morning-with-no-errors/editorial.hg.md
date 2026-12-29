## Samasya

**Wo hisse dhoondo jinmein gateway ne bahut der tak kuch nahi likha.**

```text
Input
1
{"stamps": ["09:15:00", "09:15:20", "09:15:50", "09:19:10", "09:19:10", "09:19:30"], "opens": "09:15:00", "closes": "09:20:00", "quiet": 45}

Output
[{"from": "09:15:50", "seconds": 200, "to": "09:19:10"}]
```

Ek hi lamba hissa 09:15:50 aur 09:19:10 ke beech hai, yaani 200 second jabki limit 45 hai.

## Samasya samjho

- Hisse padosiyon ke beech naape jaate hain, isliye barabar time ka hissa 0 ka hota hai.
- Khulna aur band hona bhi hisse ke sire hain.
- Theek `quiet` second abhi bhi theek hai.

> **Note:** Quiet times haath mein hon to sawaal behtar hote hain: kya us waqt backup chala, kya network ruka, kya baaki logs bhi usi minute chup hue?

## Hal tak pahuncho

### Example 1: ek gateway jo lunch mein band ho gaya

10:00:00 par khulta hai, 10:05:00 par band, limit 60. Lines 10:00:30 aur 10:01:20 par. Hisse 30, 50 aur 220 second ke hain. Sirf aakhri, band hone tak ka, bahut lamba hai.

**Kyun ye example?** Sabse badi chuppi aksar aakhri line ke baad hoti hai, aur lines ki koi jodi use nahi dikhati.

### Brute force

Din ko second-second chalo aur gino ki kitni der kuch nahi aaya. Sahi hai, par trading day mein 22,500 second hain, chahe log mein das lines hon.

### Optimal

Khulne aur band hone ke beech ki lines rakho. Aage khulna aur ant mein band hona jodo. Phir padosi jodiyon par ek chakkar kaafi hai: dono time seconds mein badlo, ghatao, aur antar limit se upar ho to jodi rakho. `HH:MM:SS` mein likhe time string ki tarah sahi compare hote hain, kyunki har hisse mein do digits hain.

## Code likho

Input padho, `quiet_times` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Sirf line ko line se milana. Jo gateway hamesha ke liye ruk gaya, uski chuppi ke baad koi line nahi, isliye sabse bura case hi chhoot jaata hai.

**Jab log kuch nahi kehta, to wahi uski baat hai.**
