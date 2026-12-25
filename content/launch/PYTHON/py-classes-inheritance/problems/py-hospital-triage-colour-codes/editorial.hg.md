## Samasya

**Chaar tay colours ko kaise likho jo naam ya number dono se milein?**

```text
Input        Output
4            GREEN 3
NAME GREEN   YELLOW 2
CODE 2       YELLOW 2
UP GREEN     unknown
NAME red
```

Naam lookup se code 3, code lookup se YELLOW, GREEN se ek step upar YELLOW, aur `red` koi member naam nahi hai.

## Samasya samjho

- `Triage[s]` galat word par `KeyError` deta hai, `Triage(v)` galat number par `ValueError`; program dono pakadta hai.
- Board par wahi aata hai jo `Triage` par loop deta hai.

> **Note:** doosra naam board par nahi dikhna chahiye.

## Hal tak pahuncho

### Example 1: alias ka kaam

`RED` admit karo, phir `CRITICAL`. Dono lookup wahi ek object dete hain, to dictionary mein ek hi key hai aur ginti 2 ho jaati hai. Class par loop ab bhi chaar members deta hai, to board `RED=2` aur zeros dikhata hai. `UP YELLOW` code 1 nikalta hai aur `RED 1` print karta hai.

**Kyun ye example?** do alag words bina kisi extra line ke ek counter tak pahunche.

### Brute force

Chaar strings ki list aur `index` se bhi ho jaata hai, `CRITICAL` ke liye `if` aur codes ke liye range check ke saath. Chalta hai, par jahan bhi word aata hai wahan special case yaad rakhna padta hai.

### Optimal

`Enum` se inherit karo aur `auto()` ko likhne ke order mein 1 se 4 dene do. `CRITICAL = RED` value dohrata hai, aur Enum dohrayi value ko alias bana deta hai: kisi bhi naam se `RED` milta hai, aur loop alias ko chhod deta hai. `step_up` value ek ghatata hai, 1 se neeche nahi, aur `Triage(...)` se wapas member banata hai.

## Code likho

Ek `Triage` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `CRITICAL = auto()` likhna, jisse code 5 wala paanchvan colour aur board par paanchvan column ban jaata hai.

**Enum member ek object hai jiska naam aur value hai, aur tum kisi se bhi us tak pahunch sakte ho.**
