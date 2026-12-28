## Samasya

**Sealed marks wale text ko tokens mein badlo, taaki har allowed mark ek token bane aur sirf unke beech ka text table se kate.**

```text
Input                      Output
1                          3
2 2 8                      300 100001 301
97 98 300
300 99 301
100001 1 3 60 101 62
100002 0 2 60 98
97 98 60 101 62 97 98 99
```

`<e>` text ko `ab` aur `abc` mein baantta hai, jinse 300 aur 301 milte hain, aur beech mein 100001 hai.

## Samasya samjho

- Jo mark band hai wo kuch nahi baantta.
- Do sate hue marks ke beech khaali piece hai, jisse koi token nahi banta.
- Marks ke numbers aur joins ke numbers kabhi nahi takraate.

> **Note:** Ye suraksha ki baat bhi hai. User end mark ke letters type kar de aur wo wahan allowed ho, to model maan leta hai ki text khatam ho gaya.

## Hal tak pahuncho

### Example 1: marks `<a` aur `<a>`, dono chalu

Text hai `b<a>b<a`. Jagah 0 saadi hai. Jagah 1 par dono marks fit hain aur lamba `<a>` jeetta hai, isliye piece `b` band hota hai aur mark likha jaata hai. Jagah 4 saadi hai. Jagah 5 par sirf `<a` fit hai. Jawab `b`, `<a>`, `b`, `<a`: 4 tokens.

**Kyun ye example?** Wahi letters alag mark dete hain, ye is par hai ki unke baad kya aata hai.

### Brute force

Har jagah saare marks compare karo aur fit hone wala sabse lamba rakho. Thode marks ke liye ye sahi aur kaafi tez hai; dheema hissa hai piece ke har step par poori join table upar se padhna.

### Optimal

Band marks hata do aur baaki ko ghatti lambai mein rakho, taaki jo pehla fit ho wahi is jagah ka jawab ho. Yaad rakho khula piece kahan se shuru hua. Mark par khule piece ko encode karo, mark ka number likho aur uske baad koodo. Ant mein aakhri piece encode karo.

## Code likho

Input padho, `encode_with_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n·g + joins) hai aur extra space O(n) hai.

Aam galti: Sabse lamba mark chunne ke baad poochna ki "allowed hai?". Band mark shuru se hi dikhna nahi chahiye.

**Pehle marks ko seal karo, aur joins ko sirf beech ka text dikhao.**
