## Samasya

**Har piece ke baad wo har letter bhejo jo ab kisi stop string ka hissa nahi ban sakta.**

```text
Input          Output
1              3 0 2 0 0
4 1            go_EN
go_ E NE ND!
END
```

`E` rukta hai, `ENE` aane par pata chalta hai ki sirf aakhri letter se `END` ban sakta hai isliye `EN` jaata hai, aur `END` khud kabhi nahi jaata.

## Samasya samjho

- Rukna us letter se tay hota hai jahan koi stop string pehli baar poori hui, is se nahi ki text ke pieces kaise bane.
- Ruka hua hissa jitna ho sake chhota hai, par zaroorat se chhota kabhi nahi.
- Jo text nahi ruka uske ant mein ruke letters aam text hain aur bhejne zaroori hain.

> **Note:** Chat pages ye hamesha karte hain: `<|end|>` jaise end marks aksar do ya teen tokens mein aate hain.

## Hal tak pahuncho

### Example 1: do stop strings

Stops `ababac` aur `ac`, text `xaba`. Ant `a` aur `aba` dono se stop string shuru hoti hai. Sirf `aba` rokna safe hai: `x` bhejo. Agla letter `x` aaye to poora `abax` jaata hai.

**Kyun ye example?** Isse dikhta hai ki sabse lamba ant kyun chahiye: sirf `a` rokne par `ab` dikh jaata, aur aage `bac` aa sakta hai.

### Brute force

Poora text rakho aur har letter ke baad har ant jaancho. 300,000 letters par ye arabon steps hain.

### Optimal

Bheje hue letters phir kabhi kaam ke nahi, isliye sirf ruka hissa rakho, zyada se zyada 19 letters. Use piece se jodo. Har stop string dhoondo aur jo pehle khatam ho wo lo, tie par lambi. Koi na mile to ant ko sabse lambe se neeche tak dekho aur har ek ko shuruaaton ke set mein dhoondo.

## Code likho

Input padho, `send_safely` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((L + n * w) * m), w the longest stop string hai aur extra space O(L) hai.

Aam galti: Jo stop string pehle shuru hoti hai use lena. Uske andar ki chhoti wali pehle poori ho sakti hai, aur stream mein wo text ko pehle hi khatam kar chuki hai.

**Jo ab bhi ant ban sakta hai use roko, baaki sab turant bhejo.**
