## Samasya

**Jab bhi surakshit ho, database ke bina kaho "aisa PIN nahi hai", aur asli PIN ke baare me ye kabhi mat kaho.**

```text
Input                Output
13                   110001 centre 1
10 5 2               400002 unknown 0
have 110001 centre   560011 unknown 1
have 560034 lake     560011 unknown 0
look 0 110001        560011 unknown 1
look 0 400002        560011 hill 1
look 1 560011        400002 port 1
look 5 560011        560034 lake 1
look 6 560011
open 7 560011 hill
look 7 560011
open 8 400002 port
look 8 400002
look 8 560034
```

400002 ko bit 6 chahiye, jo off hai, isliye jawab muft me milta hai. 560011 ittefaq se nikal jaata hai; ek sawaal se mark banta hai, aur second 6 tak mark jawab deta hai.

## Samasya samjho

- Bits scan ko rokte hain, kyunki zyada tar banaye hue codes kisi off bit par lagte hain.
- Marks un thode se codes ko baar baar poochne se rokte hain jo nikal jaate hain.
- Limit memory ko bachati hai: codes bhejne wala ye tay na kare ki tumhari kitni memory lage.

> **Note:** Jitne zyada bits on, utne zyada banaye hue codes nikalte hain. Asli system me line kaafi badi rakhi jaati hai, aur samay samay par phir se banayi jaati hai.

## Hal tak pahuncho

### Example 1: ek office jo khulta hai

Ek bit, limit 2. 300001 aur 300002 ke liye 0 par poocha gaya aur marks bane. 300002 1 par khulta hai. Uske bits on hote hain aur uska mark phenka jaata hai, isliye agle look ko office milta hai, aur 300003 ke mark ke liye jagah hai.

**Kyun ye example?** Bits bhool jao, to jo code pehle nahi nikalta tha wo hamesha ke liye mana ho jaata hai. Mark bhool jao, to wo mark ke marne tak mana hota hai.

### Brute force

Har look par saare codes se bits phir se banao, aur marks ki list filter karo. Sahi hai, par ise wahi list chahiye jiske liye memory nahi hai.

### Optimal

Bits ko on karo aur kabhi off mat karo, kyunki ek bit kai codes ka ho sakta hai. Marks dictionary me rakho: use banne ka kram yaad rehta hai, aur sabki life barabar hai, isliye pehla mark hi agla marne wala hai. To bhar jaane par pehle ko hatana sahi hai, chahe wo zinda ho ya mara hua.

## Code likho

Ek `PinDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(size + limit) hai.

Aam galti: Har anjaan code ka mark banana, unka bhi jinhe bits mana karte hain. Scan me har code ek hi baar aata hai, isliye ye marks kisi ke kaam nahi aate, aur kaam ke marks ko bahar kar dete hain.

**Sasti aur pakki jaanch pehle rakho, aur "nahi hai" ki har yaad ko ek end aur ek limit do.**
