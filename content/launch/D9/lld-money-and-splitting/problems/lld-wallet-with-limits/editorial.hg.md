## Samasya

**Paisa tabhi hilao jab balance, saari limits aur doosra wallet, sab raazi hon.**

```text
Input              Output
8                  ok
wallet asha 200    ok
daily food 50      limit
limit asha food    ok
add asha 1 100     add:100:100 pay:30:70 pay:30:40
pay asha 1 30
pay asha 1 30
pay asha 2 30
statement asha 5
```

Limit ne din 1 par 30 sun liye hain, isliye 30 aur mana hai. Din 2 0 se shuru hota hai. Statement sirf wahi dikhata hai jo sach mein hua.

## Samasya samjho

- Poochna (`allows`) aur batana (`spent`) do alag call hain. Poochna dohra sakte ho, batana nahi.
- Din ki ginti limit ki hai, kyunki use kai wallets baant sakte hain.
- `low`, `limit`, `full` jaanch ka kram hai, isliye use ek hi jagah likho.

> **Note:** Entry usi kadam mein banti hai jo balance badalta hai. Isliye dono kabhi alag nahi ho sakte.

## Hal tak pahuncho

### Example 1: bhai aur behen, dono ki ek hi pocket limit

Dono wallets ke paas wahi `DayLimit(100)` hai. Tara 70 deti hai. Om 40 dena chahta hai: 70 + 40 yaani 110, isliye `limit`. Wo 30 deta hai, aur limit dono ke liye khatam.

**Kyun ye example?** Har wallet apni ginti rakhta to Om ke 40 nikal jaate.

### Brute force

Din, jod aur kharch ki ginti `Wallet` mein daalo, har ek ka apna `if`. Ek wallet aur do jaani hui limits par chalta hai. Saajhi limit aur program ka `Guard` isme nahi aate.

### Optimal

Har limit ek object hai jiski apni yaad hai. Wallet unki list rakhta hai. Ek private method mana karne ki wajah deta hai, ek balance badalta hai aur entry likhta hai. `send` pehle sabse poochta hai, doosre wallet se jagah bhi, aur uske baad hi badalta hai. `statement` copy return karta hai.

```text
     «interface»
        Limit <------------------ Wallet ----> other Wallet
   allows(day, amount)     0..*   add, pay, send      (send)
   spent(day, amount)             balance, statement
     ^      ^       ^             |
     |      |       |             +-- entries "kind:amount:balance"
 DayLimit CountLimit Guard
                    (the program's)
```

## Code likho

Ek `Wallet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l) for a spending with l limits hai aur extra space O(n) for n entries hai.

Aam galti: Pehle paisa le lena aur phir dekhna ki doosra wallet bhara hai. Paisa gaya, aur limits ne aisa kharch sun liya jo hua hi nahi.

**Pehle sabse poocho, phir sab badlo.**
