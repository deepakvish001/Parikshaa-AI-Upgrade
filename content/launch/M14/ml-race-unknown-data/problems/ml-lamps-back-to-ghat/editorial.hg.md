## Samasya

**Har tairte diye ko uska ghat do, jab sirf kuch diyon par nishaan hai aur har ghat ke diye ek mudi hui dhaara banate hain.**

```text
Input              Output
1                  1 1 1 0 0 0 1 0 0 1 0 1
9001 0 2 1 6 0
-1.241 -0.396 -1
-0.888 -0.533 -1
-1.427 -0.153 -1
-1.060 0.981 -1
-0.375 0.408 -1
-0.168 0.199 -1
-2.038 0.506 -1
-0.531 0.520 0
-0.815 0.758 -1
-1.645 0.050 1
-1.168 1.187 -1
-1.393 -0.240 -1
```

Aasaan case ki dhaarayein chhoti seedhi rows hain. Har diye ko wahi nishaan milta hai jo uski apni row mein hai.

## Samasya samjho

- Usi dhaara par door ka nishaan, doosri dhaara ke paas wale nishaan se zyada maayne rakhta hai.
- Bina nishaan wale diye dhaara ka aakaar dikhate hain, isliye sabse zyada jaankari unhi mein hai.
- Ude hue diye do dhaaraon ke beech jhoothe pul ban sakte hain.

> **Note:** Kadmon ki seedhi lambai jodne se fayda nahi. Triangle ke niyam se seedhi chhalaang kisi bhi raaste se lambi nahi hoti, isliye phir sabse paas ka nishaan hi jeetega.

## Hal tak pahuncho

### Example 1: ek row mein chaar diye

Nishaan A 0 par hai, diye 1, 2 aur 3 par, aur nishaan B 5 par doosri dhaara mein. Diya 3, A se 3 aur B se 2 door hai. Paanchvi power ke saath A se raasta 1 + 1 + 1 = 3 ka hai aur B se chhalaang 32 ki. Diya 3, A ko jaata hai.

**Kyun ye example?** Isse dikhta hai ki power teen chhote kadmon ko kitna sasta bana deti hai.

### Brute force

Naamon ko badhao: hamesha wo bina naam ka diya jodo jo kisi naam wale ke sabse paas ho. Ye raaste ke sirf sabse lambe kadam ko dekhta hai. Achha chalta hai, par ek bhatka hua diya pul khol sakta hai.

### Optimal

Kadam ka kharch lambai ki power 5 rakho. Lambi chhalaang bahut saare chhote kadmon se kahin mehngi hai, phir bhi har kadam thoda ginta hai, isliye patle pul kam lalchaate hain. Dijkstra ki khoj saare nishaanon se cost 0 par shuru karo. Hamesha sabse saste intezaar wale diye ko tay karo aur jahan uske raaste se sasta pade wahan uska naam aage do. NumPy mein har round ek array step hai.

## Code likho

Input padho, `trace_lamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: Naamon ko padosiyon ke bade ghere mein failne dena. Wo jaldi hi paani ke paar doosri dhaara tak pahunch jaata hai.

**Labels kam hain, par data ka aakaar muft mein milta hai.**
