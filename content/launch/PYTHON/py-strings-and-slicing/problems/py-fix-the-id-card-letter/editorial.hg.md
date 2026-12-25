## Samasya

**Code ki theek ki hui copy kaise banaoge jabki saare purane versions waise hi rahein?**

```text
Input   Output
ROLL7   TOLL7
3       TOLL9
0 0 T   ROXL7
1 4 9   ROLL7
0 2 X
```

Version 1 `TOLL7` hai, jo `ROLL7` se bana. Version 2 version 1 ko `TOLL9` banata hai. Version 3 wapas version 0 par jaata hai aur `ROXL7` paata hai, jo dikhata hai ki version 0 kabhi nahi badla.

## Samasya samjho

- Har correction ek purana version padhta hai aur nayi string banata hai.
- Negative position ant se ginti hai, aur code ke bahar ki position kuch nahi badalti.

> **Note:** `code[p]` ko assign karne par error aata hai, kyunki strings edit nahi hoti.

## Hal tak pahuncho

### Example 1: ek negative position

`MESS4` lo aur position `-2`. Length 5 hai, to `-2` ka matlab position 3, letter `S`. Usse pehle ka hissa `MES` hai, naya letter `T`, aur baad ka hissa `4`. Jodne par `MEST4`. Agar `-2` se hi slice karte to baad ka hissa `code[-1:]` hota, jo ittefaq se chal jaata, par `-1` ke saath wo `code[0:]` ban jaata, yaani poora code.

**Kyun ye example?** ye dikhata hai ki slice se pehle position theek kyun karte hain.

### Brute force

Characters ki list banao, ek item set karo aur list ko wapas join karo. Sahi hai, aur list edit ho sakti hai, par har correction mein ek extra step lagta hai.

### Optimal

Pehle `-n ≤ p < n` check karo; na ho to `code` waise hi return karo. p negative ho to n jodo. Phir `code[:p] + c + code[p + 1:]` return karo. Har slice naya tukda banati hai aur plus nayi string banate hain, to purana version safe rehta hai. Ek correction ka time code ki length jitna hai.

## Code likho

Input padho, `change_letter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(q * n) hai.

Aam galti: bhool jaana ki `code[-1 + 1:]` poori string hai.

**String ko badlo mat; jo nayi chahiye wo banao.**
