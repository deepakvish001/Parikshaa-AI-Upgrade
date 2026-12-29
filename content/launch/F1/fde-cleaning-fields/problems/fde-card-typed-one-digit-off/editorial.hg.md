## Samasya

**Type kiye cards ko known, new, theek kiye hue aur "patient se poocho" mein baanto, do logon ko kabhi mila kar nahi.**

```text
Input
1
{"known": ["31045869", "40719263", "70001233"], "typed": ["3104 5869", "40719563", "7000123"]}

Output
{"card": "31045869", "status": "known"}
{"card": "40719263", "status": "typo"}
{"card": null, "status": "ask"}
```

Ek card list mein hai, ek mein galti hai jiska ek hi card ho sakta hai, aur ek itna chhota hai ki card ho hi nahi sakta.

## Samasya samjho

- Check mark batata hai: galti hui thi ya nahi?
- List batati hai: kaunsa card likhna tha?
- Do mumkin cards koi jawab nahi hain.

> **Note:** Saaf dikhti repair bhi counter par dikhao: "Kya ye Meena Joshi hain?" Ek sawaal mili hui dawa history se sasta hai.

## Hal tak pahuncho

### Example 1: list mein `11111112` aur type kiya card `11111121`

Digits `1111112` se 2 + 3 + 4 + 5 + 6 + 7 + 16 = 43 milta hai, aur remainder 10 hai. Mark `X` hona chahiye par `1` hai, isliye galti hui. `11111112` ke mukaable aakhri do signs ki jagah badli hai. Paas ka card yahi ek hai, isliye status `typo` hai.

**Kyun ye example?** Galti khud check mark ko khiskati hai, aur remainder 10 bhi aa jaata hai.

### Brute force

Type kiye card se wo saare cards banao jinme ek galti se ye ban sakta tha, lagbhag nabbe, aur jo list mein hain unhe rakho.

### Optimal

Pehle mark nikalo. Sahi hai to `known` aur `new` ke beech sirf list faisla karti hai. Galat hai to list par chalo aur gino kitni jagah alag hain: ek jagah, ya do padosi ulte. Sirf akela nateeja maano.

## Code likho

Input padho, `check_card` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) per typed card, k known cards hai aur extra space O(k) hai.

Aam galti: Mark dekhe bina paas ke cards dhoondna. Tab naye card ko galti kaha jaata hai, aur thode dheele rule se use kisi aur patient ka number mil jaata hai.

**Mark galti dhoondta hai, list card dhoondti hai, aur shak insaan ke paas jaata hai.**
