## Samasya

**Ek phone aur ek address ke peeche ke alag alag log dhoondho.**

```text
Input
1
{"records": [{"id": 31, "name": "Kamla Devi", "born": 1948}, {"id": 32, "name": "Ravi Singh", "born": 1974}, {"id": 40, "name": "kamla devi ", "born": 1948}, {"id": 41, "name": "Pinky", "born": 2009}]}

Output
{"ask": [], "people": [[31, 40], [32], [41]]}
```

Do records 1948 wali Kamla Devi ke hain, aur usi address par do log aur rehte hain.

## Samasya samjho

- Yahan phone aur address sab records mein same hain, isliye wo kuch saabit nahi karte.
- Alag saal do logon ko alag karta hai. Khaali saal apne aap na kisi ko alag karta hai na jodta hai.
- `ask` asli result hai: front desk ke liye ek list, error nahi.

> **Note:** Galat alag karna agli visit par ek sawaal ka kharcha hai. Galat jodna ek patient ke lens ka power doosre ke card par daal deta hai. Isliye shak wale record par andaza nahi lagate.

## Hal tak pahuncho

### Example 1: do Asha aur ek bina saal ka record

Record 2 kehta hai Asha, 1980. Record 1 mein Asha hai par saal nahi, to abhi wo usi ka hai. Phir record 3 kehta hai Asha, 1981. Ab do log pata hain, aur record 1 `ask` mein jaata hai.

**Kyun ye example?** Baad ka record aane par record 1 ka jawab badal jaata hai, isliye raaste mein tay nahi kar sakte.

### Brute force

Har record ke liye same name wale baaki sab dekho aur unke saal jama karo. 60 records par 3,600 baar dekhna padta hai, aur har record wahi saal phir se nikaalta hai.

### Optimal

Ek chakkar mein har id ko name aur phir saal ke dict mein daalo. Uske baad har name dekho: bina saal wali ids nikaalo, aur bache hue saal gino. Koi nahi: wo ek insaan hain. Ek: usi insaan mein judte hain. Zyada: `ask` mein jaate hain.

## Code likho

Input padho, `people_here` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Bina saal wale records ko padhte padhte hi rakh dena. Tab result sheet ke kram par nirbhar ho jaata hai.

**Pehle ek name ke baare mein sab kuch jama karo, phir anjaan ka faisla karo.**
