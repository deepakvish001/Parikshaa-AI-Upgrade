## Samasya

**Sheet ko board tak aise lao ki logon ka kaam na mite, koi write andhere mein na ho, aur bad sheet ki wajah se koi stand band na ho.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n7;Lake Gate;CP-114;31/03/2027;24", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}], "sent": {"S-007": {"place": "Lake Gate", "permit": "CP-114", "valid_till": "2027-03-31", "cycles": 20, "allowed": 30, "open": true}}, "cards": {"S-007": {"place": "Lake Gate, north side", "permit": "CP-114", "valid_till": "2027-03-31", "cycles": 20, "allowed": 30, "open": true, "version": 3}}, "trouble": {"S-007": ["late"]}}

Output
{"cards": {"S-007": {"allowed": 30, "cycles": 24, "open": true, "permit": "CP-114", "place": "Lake Gate, north side", "valid_till": "2027-03-31", "version": 4}}, "clash": {}, "closed": [], "failed": [], "held": [], "sent": {"S-007": {"allowed": 30, "cycles": 24, "open": true, "permit": "CP-114", "place": "Lake Gate", "valid_till": "2027-03-31"}}, "writes": 1}
```

Sample 1 mein kisi ne stand 7 ka place haath se badla hai, isliye sirf `cycles` likha jaata hai. Pehle write ka jawab nahi aata par wo save ho gaya: doosre read mein karne ko kuch nahi bacha, isliye kul ek hi write hai.

## Samasya samjho

- `sent` job ki yaaddaasht hai. Uske bina "alag hai" se pata nahi chalta ki kisne kya badla.
- `409` aur jawab na aane ka ilaaj ek hi hai: dobara padho, dobara tay karo.
- Bad row wala stand gaya nahi hai; sirf uski row bad hai.

> **Note:** Subah Meenal ko clashes dono values ke saath dikhao. Din mein do teen normal hain; pachaas ka matlab hai ki koi rule galat hai.

## Hal tak pahuncho

### Example 1: ek stand, ek shaam

Pichhli baar 20 cycles bheji, row 24 kehti hai, card 20: 24 likho. Pahunchne se theek pehle koi 18 kar deta hai, isliye jawab `409` hai. Taaza card 18 kehta hai, row 24, pichhla bheja 20: teeno alag. Ab ye clash hai, card par 18 rehta hai, aur `sent` mein 20.

**Kyun ye example?** Wahi change naye version ke saath dobara bhejne se 18 mit jaata.

### Brute force

Har stand ke liye sab kuch poora likho: padho, fields baanto, writes gino. Chalta hai, par loop do jagah likha jaata hai, ek baar rows ke liye aur ek baar band karne ke liye, aur dono dheere dheere alag ho jaate hain.

### Optimal

Ek helper card padhta hai, plan se poochhta hai ki kya badalna hai, likhta hai, aur zyada se zyada 4 baar dohraata hai. Row ka plan har field ke liye teen values milata hai. Gaye hue stand ka plan `open` ko `False` karna hai. Kaun gaya, aur unhe hold karna hai ya nahi, ye purane `sent` se pehle hi nikaal lo. Ant mein jhagde wale fields chhodkar row se naya `sent` banao.

## Code likho

Input padho, `sync` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s · f) hai aur extra space O(s · f) hai.

Aam galti: Har us stand ko band karna jiski row `rows` mein nahi hai. Date mein typing ki galti wala stand bhi wahan nahi hota, aur ek kharab shaam un stands ko band kar deti hai jo cycles kiraye par de rahe hain.

**Do nahi, teen values milao, aur jawab na aane ko dobara dekhne ki wajah maano.**
