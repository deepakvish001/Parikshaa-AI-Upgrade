## Samasya

**Jo entries `if` mein true ki tarah chalti hain unhe gino, aur pehli false wali dhoondo.**

```text
Input       Output
1           3 3
4
true
"present"
0
1
```

`true`, `"present"` aur `1` truthy hain, to ginti `3` hai. `0` teesri entry hai, to doosra number `3` hai.

## Samasya samjho

- Truthy ka matlab `true` ke barabar hona nahi; matlab `if` use maan leta hai.
- Position `1` se ginte hain, aur `0` matlab koi falsy entry nahi.

> **Note:** khaali array aur khaali object truthy hain.

## Hal tak pahuncho

### Example 1: chhoti si raat

Entries `"no"`, `undefined` aur `[]` lo. Word `"no"` khaali string nahi hai, to truthy hai. `undefined` falsy hai aur position `2` par hai. Khaali array truthy hai. Jawab `2 2` hai.

**Kyun ye example?** do entries insaan ko "nahi" jaisi lagti hain, par JavaScript unhe haan bolta hai.

### Brute force

Har entry ko `===` se `false`, `0`, `""`, `null` aur `undefined` se compare kar sakte ho. In par chal jaata hai, par condition lambi hai aur ek value bhoolne se jawab badal jaata hai.

### Optimal

JavaScript mein har value condition ke andar `true` ya `false` ban jaati hai. Falsy values ki list chhoti aur fixed hai: `false`, zero, khaali string, `null`, `undefined` aur `NaN`. Baaki sab truthy hai, har array aur object bhi, khaali wala bhi. Isliye `if (entry)` likho aur gino. Pehli baar condition fail ho to position yaad rakho.

## Code likho

Input padho, `tally` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(1) hai.

Aam galti: `==` se `false` ke saath compare karna, jo `"0"` aur `[]` ko false bolta hai jabki `if` unhe maan leta hai.

**Chhoti falsy list yaad rakho; baaki sab true hai.**
