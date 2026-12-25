## Samasya

**Template ke har blank ko defaults ke saath ek hi pass mein kaise bharo?**

```text
Input                       Output
2 2                         [Dear Meena, class 7B.]
name=Meena                  [Bus none, fee {fee}]
cls=7B                      missing=1
Dear {name}, class {cls}.
Bus {bus:none}, fee {fee}
```

`name` aur `cls` pata hain, to badal jaate hain. `bus` apna default `none` leta hai. `fee` ki na value hai na default, to wo rehta hai aur `missing` 1 hai.

## Samasya samjho

- Pata wali value hamesha default se jeetti hai, khaali ho tab bhi.
- Replacement ne jo likha wo dobara nahi bharta.

> **Note:** jo braces blank nahi banate wo bas copy ho jaate hain.

## Hal tak pahuncho

### Example 1: ek line mein teeno rules

Maan lo sirf ek value hai: `who` = `Asha`. `{who} of {town:Agra} pays {sum}` lo. Pehle match ka name `who` pata hai, to `Asha` aata hai. Doosre ka name `town` aur default `Agra` hai, to `Agra` aata hai. Teesre ka name `sum` hai aur default nahi, to match khud wapas jaata hai aur gina jaata hai. Line banti hai `Asha of Agra pays {sum}`.

**Kyun ye example?** teeno rules ek ek baar lagte hain.

### Brute force

Line ko character by character padho aur har `{` par blank khud parse karo. Chalta hai par index checks dhyan se karne padte hain.

### Optimal

Pattern `\{([a-z]+)(?::([^{}]*))?\}` name pakadta hai, aur colon ho to default bhi. `re.sub` har match par tumhara function chalata hai aur jo wo return kare wahi likhta hai. Optional group na mile to `None` hota hai, jabki khaali default `""` hai, isliye `None` se compare karo. Jo blank bina badle wapas kiya use gino.

## Code likho

Input padho, `fill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(length) hai.

Aam galti: dictionary par `replace` ka loop chalana, jo value ke andar aaye blanks bhi bhar deta hai aur defaults dekh hi nahi sakta.

**Jab replacement ko faisla lena ho, `re.sub` ko function do.**
