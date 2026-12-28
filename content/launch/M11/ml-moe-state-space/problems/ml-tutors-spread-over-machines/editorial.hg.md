## Samasya

**Tutors wale model ke parameters, sabse bhari machine ke bytes, safar karne wale bytes aur kam se kam machines gino.**

```text
Input                     Output
1                         740 284 872 96 2
4 8 2 4 1 100 2 2 3 900
```

Chaar tutor do machines par, yaani har machine par 2 aur 872 bytes. Ye 900 mein aata hai, isliye 2 machines kaafi hain.

## Samasya samjho

- Total saare tutor ginta hai, active har layer mein sirf `k`. Routers dono mein poore gine jaate hain.
- Shared hissa copy hota hai, isliye har machine par lagta hai aur machines badhane se kabhi nahi ghatta.
- Bheje gaye bytes dono taraf ke hain: `d` numbers jaate hain aur `d` wapas aate hain.

> **Note:** Isiliye aise models sparse kehlate hain: memory total ke hisaab se lagti hai, ganit active ke hisaab se.

## Hal tak pahuncho

### Example 1: chhe tutor, ek layer

Lo d = 10, h = 20, k = 2, shared 1000, width 2. Ek tutor mein 430 parameters aur router mein 60 hain. Total 3640, active 1920. 4 machines par sabse bhari ke paas 2 tutor hain: 2 x (1060 + 860) = 3840 bytes. Har machine par 5 token hon to 5 x 2 x 3 = 30 visits bahar jaati hain, aur 30 x 20 x 2 = 1200 bytes bheje jaate hain. Memory 3000 bytes ho to copy wale hisse ke baad 880 bachte hain, 860 ke ek tutor ki jagah: 6 machines.

**Kyun ye example?** Chhe tutor 4 mein barabar nahi bantte, isliye ceiling ka asar dikhta hai.

### Brute force

Tutors baanto, machine aur tutor ki har jodi jaancho, aur machines ki har ginti aazmao. Dono 2,000 hon to ek case mein laakhon steps hain.

### Optimal

Machine i ke paas tutors ka ek hissa hai, aur uski visits ka theek wahi hissa muft hai. Saari machines par ye hisse jodo to 1 banta hai, isliye `machines - 1` machines jitni visits safar karti hain. Aakhri jawab ke liye dekho ki khaali memory mein har layer ke kitne tutor aate hain, phir tutors ko usse divide karke upar round karo.

## Code likho

Input padho, `tutor_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Saare tutors ke bytes ko khaali memory se divide karna. Machine aadha tutor nahi rakh sakti; bachi jagah bekaar jaati hai.

**Tutor poore hote hain: machine par kitne hain use upar round karo, kitni jagah hai use neeche.**
