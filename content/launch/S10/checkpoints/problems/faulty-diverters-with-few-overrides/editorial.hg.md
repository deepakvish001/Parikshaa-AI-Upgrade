## Samasya

**Wo sabse achha time nikaalo jiska vaada operator sabse bura karne wale diverters ke khilaaf kar sake.**

```text
Input    Output
4 6 1    3
0110
1 2 1
2 4 2
2 3 1
3 4 1
3 1 5
1 4 20
```

Ek override ke saath raasta 1, 2, 4 ko 3 seconds lagte hain. Bina override ke junction 2 bag ko 3 par aur junction 3 wapas 1 par baar baar bhej sakta hai.

## Samasya samjho

- Override diverter ke chalne se pehle chuna jaata hai.
- Jo loop diverter dohra sake, wo time ko anant bana deta hai.
- Bina belt wala faulty junction ek jaal hai.

> **Note:** Override ki ginti state ka hissa hai, kyunki wahi junction zyada overrides ke saath behtar hai.

## Hal tak pahuncho

### Example 1: ek self loop

Junction 1 faulty hai, ek belt khud par aur ek belt 2 ko 5 seconds ki. 0 override par diverter hamesha ghumata hai. 1 override par operator turant 2 wali belt leta hai, to vaada 5 hai.

**Kyun ye example?** Isse dikhta hai ki faulty junction bina override ke bekaar aur override ke saath aasaan ho sakta hai.

### Brute force

Har state ko tab tak dobara nikaalna jab tak kuch na badle, junctions jitne rounds le sakta hai.

### Optimal

n se peeche ki taraf states (junction, bache overrides) par chalo, n ke saare states 0 par. Sabse chhota nikaalo. Usse pehle wale working junction ko ye time plus belt milta hai. Faulty junction override use kar sakta hai: ek override zyada wale state ko wahi candidate milta hai. Bina override ke use saari belts pakki chahiye, aur wo sabse badi leta hai. Kab, ye pakki belts gin kar pata chalta hai. Jo state kabhi pakka na ho, uska vaada nahi hai.

## Code likho

Input padho, `guaranteedTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:faulty-diverters-with-few-over-run]]

Time complexity O(m · k · log(m · k)) hai aur extra space O((n + m) · k) hai.

Aam galti: faulty junction ko pehli belt se hi value de dena, ya override kharch karna bhool jaana.

**Minimum wala node ek child ka wait karta hai, maximum wala sabka.**
