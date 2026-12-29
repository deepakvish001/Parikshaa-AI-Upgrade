## Samasya

**Ek machine ke baare mein do sawaalon ke jawab do, ek jisse restart hota hai aur ek jisse sirf passengers ko mana kiya jaata hai.**

```text
Input
2
{"machine": {"started": 100, "set_up": true, "beat": 998, "leaving": false, "links": {"bank": {"must": true, "ok_at": 990}, "printer": {"must": true, "ok_at": 995}}}, "now": 1000, "limits": {"start": 60, "beat": 10, "link": 30}}
{"machine": {"started": 100, "set_up": true, "beat": 980, "leaving": false, "links": {"bank": {"must": true, "ok_at": 990}}}, "now": 1000, "limits": {"start": 60, "beat": 10, "link": 30}}

Output
{"alive": true, "ready": true, "waits_for": []}
{"alive": false, "ready": false, "waits_for": []}
```

Case 2 mein beat 20 second purani hai aur limit 10 hai. Program atka hua hai, isliye na alive hai na ready.

## Samasya samjho

- `alive` sirf machine par depend karta hai, `links` par kabhi nahi.
- Start ke dauraan doosri ghadi chalti hai, kyunki abhi beat hai hi nahi.
- `waits_for` station ke staff ko batata hai ki kise phone karna hai.

> **Note:** Start ki limit phir bhi chahiye: warna jo machine taiyaari mein hi atak jaaye, wo hamesha atki rahegi.

## Hal tak pahuncho

### Example 1: ek machine jiska fare table station server se aata hai

Limits 60, 10 aur 30 hain. 800 par aakhri beat 795 ki hai aur `fares` ne aakhri baar 750 par jawab diya, 50 second pehle. Alive true hai, ready false, aur `waits_for` `["fares"]` hai. 805 par server jawab deta hai, aur machine bina restart ke turant phir ready ho jaati hai.

**Kyun ye example?** Ye wo machine dikhata hai jo sirf rukne se theek ho jaati hai.

### Brute force

Har shikayat likho, saath mein nishaan ki restart se fayda hoga ya nahi. Alive matlab koi nishaan wali shikayat nahi, ready matlab koi shikayat hi nahi.

### Optimal

Ek chhota test, "time maujood hai aur itne se zyada purana nahi", teeno ghadiyon ke kaam aata hai. Alive ki ghadi `set_up` se chuno. Jo zaroori links theek nahi, unhe jodo. Ready mein alive, set up, leaving nahi, aur khaali list ek saath aate hain.

## Code likho

Input padho, `health` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k) for k links hai aur extra space O(k) hai.

Aam galti: Dono sawaalon ko ek hi jawab dena. Tab bank ki ek kharaab line sabse busy ghante mein sheher ki har machine ko restart kar deti hai.

**Restart usi ko karo jise restart theek kar sake.**
