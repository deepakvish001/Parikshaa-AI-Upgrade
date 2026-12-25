## Samasya

**Har farm steps kaise register kare aur aisi lines banaye jo waisi hi rahein?**

```text
Input                     Output
4                         ok
reg 1 boost add 5 2       built
build 1 1 - boost boost   24 1
run 1 10                  14 2
run 1 0
```

`boost` `add` hai jisme `5` aur `2` fix hain. Do boost `10` ko `24` banate hain, aur line ka counter `1` kehta hai.

## Samasya samjho

- `limit` keyword-only hai, isliye naam aur limit mix nahi ho sakte.
- Uses ek bani line ke hain, aur naya build phir `1` se shuru karta hai.

> **Note:** `0` bhi asli limit hai.

## Hal tak pahuncho

### Example 1: beech mein limit

`up` ko times `5` aur `half` ko `less` `percent=50` se register karo. Limit `100` se build karo. `run(60)`: times `300` deta hai, jo `100` par kat jaata hai; half `50` deta hai. Sirf ant mein kaatne par `100` aata.

**Kyun ye example?** isse dikhta hai ki limit loop ke andar kyun hai.

### Brute force

Steps ka data lists mein rakho aur har operation `if` se likho. Naya step aate hi ye toot jaata hai.

### Optimal

`make_registry` closure mein ek dict rakhta hai, jo har call par naya hota hai. `register` extra arguments `*args` aur `**kwargs` se leta hai. `build` naam `*names` se leta hai, isliye uske baad `limit` keyword-only hai. Wo chune hue tuples ek list mein copy karta hai, jisse line freeze ho jaati hai. `run` `nonlocal uses` likhta hai, har step stored arguments se call karta hai aur `limit is not None` ho to har call ke baad kaatta hai.

## Code likho

Input padho, `make_registry` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * names) hai aur extra space O(q * names) hai.

Aam galti: naam `run` ke andar dhoondhna, jisse baad ke registrations purani lines badal dete hain.

**Socho closure kya pakadta hai: cheez khud, ya use dhoondhne wala naam.**
