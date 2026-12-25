## Samasya

**Template ke har pata slot ko ek baar bharo, baaki text ko mat chhedo.**

```text
Input                       Output
2                           Welcome Asha Rao on Friday!
chief Asha Rao              FridayFriday at {venue}
day Friday
2
Welcome {chief} on {day}!
{day}{day} at {venue}
```

Pehli line mein `{chief}` ban jaata hai `Asha Rao` aur `{day}` ban jaata hai `Friday`. Doosri line mein `{day}` ki dono copies bharti hain, aur `{venue}` ki koi value nahi, isliye wo braces ke saath rehta hai.

## Samasya samjho

- Slot sirf do braces ke beech small letters hote hain.
- Ek naam kai baar aa sakta hai, ya bilkul nahi.
- Daale gaye words final hain: wo slot nahi hain, chahe slot jaise dikhein.

> **Note:** string kabhi badalti nahi; `replace` tumhe nayi string deta hai.

## Hal tak pahuncho

### Example 1: slot jaise dikhne wale words

Maano `a` ka matlab `{b}` hai aur `b` ka `hi`, aur template `{a} {b}` hai. Ek pass pehle `{a}` paata hai aur wahan `{b}` rakhta hai. Phir purane slot ke baad se aage badhta hai, asli `{b}` paata hai aur `hi` rakhta hai. Result `{b} hi` hai. Naam dar naam replace karne se naya `{b}` bhi `hi` ban jaata.

**Kyun ye example?** ye dikhata hai ki naamon ke order se farq nahi padna chahiye.

### Brute force

Template par haath se chalo. Har `{` par letters padho jab tak agla character letter na ho, `}` check karo, aur naam dhoondo. Ye sahi hai, par kai lines aur kai indexes sambhalne padte hain.

### Optimal

`g` flag wala regular expression `\{([a-z]+)\}` har slot ko batata hai. `replace` ko ek function do: wo har slot par ek baar chalta hai, match aur naam leta hai, aur map se value lautata hai, ya naam pata na ho to match hi. Function jo lautaata hai wo jaise ka taisa daala jaata hai, isliye `$` ka koi khaas matlab nahi.

## Code likho

Input padho, `fillBanner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * L) hai aur extra space O(L) hai.

Aam galti: value ko sadhi string ki tarah `replaceAll` mein dena, jahan `$&` ka matlab "mila hua text" hai.

**Jab replacement is par depend kare ki kya mila, to function do.**
