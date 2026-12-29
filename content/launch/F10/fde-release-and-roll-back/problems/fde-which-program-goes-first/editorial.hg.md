## Samasya

**Release ke programs ko waves mein rakho taaki har ek ko apni zaroorat ki cheez pehle se chalti mile.**

```text
Input
1
{"release": {"screens": {"version": "3.4.0", "needs": {"fares": "3.2.0"}}, "fares": {"version": "3.2.0", "needs": {"clock": "1.4.0"}}, "voice": {"version": "2.0.1", "needs": {}}, "clock": {"version": "1.4.0", "needs": {}}}, "installed": {"screens": "3.3.0", "fares": "3.1.0", "clock": "1.3.0", "voice": "2.0.0"}}

Output
{"waves": [["clock", "voice"], ["fares"], ["screens"]]}
```

Clock ki zaroorat fare server ko hai, aur fare server ki screens ko. Isliye teen waves hain, aur `voice` pehli mein jud jaata hai.

## Samasya samjho

- Aaj jo chal raha hai wo pehle ginta hai, bundle baad mein.
- Missing need kisi bhi kram se theek nahi hoti, isliye wo pehle batayi jaati hai.
- Ghere par hona aur ghere ke peechhe hona, theek karne wale ke liye alag baatein hain.

> **Note:** Ghera ek beech ke version se theek hota hai jo purane aur naye dono saathi ke saath kaam kar sake.

## Hal tak pahuncho

### Example 1: passes, gates aur cards

Gates ko passes `2.0.0` chahiye; passes ko cards `1.2.0`; cards `1.3.0` pehle se chal raha hai. Passes kisi ka intezaar nahi karta, gates passes ka karta hai. Bundle mein naya cards nahi hai. Waves: `["passes"]`, phir `["gates"]`.

**Kyun ye example?** Ye aisi need dikhata hai jisme koi intezaar nahi lagta.

### Brute force

Kaun kiska intezaar karta hai, iski table bharo aur use har beech wale ke zariye badhao. 40 programs par ek case mein 64,000 steps hain.

### Optimal

Har need ko poori, intezaar ya missing mein baanto. Kuch missing nahi to un saare programs ko nikaalo jinke intezaar poore ho gaye: yahi ek wave hai. Dohrao. Kisi round mein koi na mile to har bache program se uske intezaaron par chalo aur unhe rakho jo khud tak wapas aate hain.

## Code likho

Input padho, `plan_night` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p · e) in the worst case, O(p + e) without a circle, for e needs hai aur extra space O(p + e) hai.

Aam galti: Har bache hue ko ghera bata dena. Tab engineer un programs mein galti dhoondhta hai jinme hai hi nahi.

**Kisi ko intezaar karane se pehle har need ko aaj chal rahe version se milao.**
