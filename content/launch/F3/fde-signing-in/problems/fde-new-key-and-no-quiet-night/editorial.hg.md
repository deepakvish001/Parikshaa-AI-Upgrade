## Samasya

**Saare programs nayi key par le jao aur purani tabhi band karo jab koi use na kare.**

```text
Input
1
{"today": 100, "quiet": 2, "nights": 5, "keys": [{"id": "K7", "made": 60, "last_used": 100}], "programs": [{"name": "bills", "key": "K7", "every": 1, "next": 1, "with_new": 200}, {"name": "tax", "key": "K7", "every": 7, "next": 3, "with_new": 200}], "others": []}

Output
{"days": 2, "keys": ["K8"], "log": ["create K8", "set bills K8", "try bills", "set tax K8", "try tax", "revoke K7"], "result": "done", "stopped": 0}
```

Do badlaav, har ek ke saath ek try call, phir do shaant din, phir revoke. Uske baad ke 40 din mein koi call mana nahi hui.

## Samasya samjho

- `last_used` sabko dekhta hai, unhe bhi jo kisi list mein nahi.
- Function rukne ke baad phir chal sakta hai, isliye wo haalat padhta hai aur kuch yaad nahi rakhta.
- `stopped` wo ginta hai jo customer ko mehsoos hoga.

> **Note:** Agar key kal raat chori hui hoti, to rukna nahi hai: turant revoke karo, aur logon ko bata do ki kuch programs rukenge.

## Hal tak pahuncho

### Example 1: purani key aakhri baar din 50 ko use hui, `quiet` 5, ek chhupa PC din 55 ko call karta hai

Din 51 se 54 shaant hain. Din 55 ko ginti 5 hoti, par us din PC call karta hai, isliye `last_used` 55 hai. Key din 60 ko jaati hai, agar phir koi call na kare.

**Kyun ye example?** Jo khud din ginta hai aur `last_used` phir se nahi padhta, wo din 55 ko us PC ko band kar deta hai.

### Brute force

Purani key ki aane wali saari calls likho aur `quiet` din ka pehla khaali hissa dhoondho. Numbers wahi hain, par jis PC ka pata hi nahi uski calls koi nahi likh sakta.

### Optimal

Key tabhi banao jab ek hi chalu ho. Purani aur nayi `made` se pehchano. Badlo, try karo, zaroorat ho to wapas karo. Phir ek loop jo pehle dekhta hai aur baad mein rukta hai: keys padho, milao, revoke karo ya ruko. Har step dobara chalana safe hai.

## Code likho

Input padho, `change_key` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + d) steps per case, d the days waited hai aur extra space O(1) hai.

Aam galti: Har run mein pehle `create()` call karna. Beech mein rukne ke baad teesri key sabse purani ko bahar kar deti hai, aur jo program abhi nahi badla wo ruk jaata hai.

**List batati hai purani key kise use karni chahiye; `last_used` batata hai kaun karta hai.**
