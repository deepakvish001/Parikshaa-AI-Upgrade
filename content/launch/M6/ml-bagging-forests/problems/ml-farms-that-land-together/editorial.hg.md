## Samasya

**Har gayab reading ko pata readings ke mean se bharo, jisme weight ye hai ki khet kitni baar ek leaf mein girte hain.**

```text
Input    Output
1        25.00000000
4 3 2    3.00000000
1 5 2
1 5 3
1 6 2
2 6 3
nan 1
10 2
40 nan
90 8
```

Khet 0 khet 1 aur 2 ke barabar paas hai aur khet 3 se kabhi nahi milta, isliye uski value 10 aur 40 ke theek beech mein hai, 90 ka koi asar nahi.

## Samasya samjho

- Jin kheton ki usi column mein reading gayab hai, wo na reading dete hain na weight.
- Trees ki ginti kat jaati hai, isliye saajhe leaves ki ginti kaafi hai.
- Leaf ke number sirf ek hi tree ke andar milaye jaate hain.

> **Note:** Nazdeeki us target se aati hai jis par forest train hua: do khet tab paas hain jab yield ke liye unka asar ek jaisa ho, chahe unke columns alag dikhein.

## Hal tak pahuncho

### Example 1: teen khet, do trees

Khet A mein khaali jagah hai, B mein 10 aur C mein 40. Tree 1 mein teeno ek leaf mein hain; tree 2 mein sirf A aur B. Tree 1 se A ko total 50 aur ginti 2 milti hai, tree 2 se 10 aur 1. Isliye value 60/3 = 20 hai. Jodon se: B ka weight 2 aur C ka 1, (20 + 40)/3 = 20.

**Kyun ye example?** Dono leaf means ka mean (25 + 10)/2 = 17.5 hota, jo alag aur galat number hai.

### Brute force

Kheton ke har jode ke leaves milao. 20000 khet aur 10 trees par ye 4 billion tulna hain, aur saare jodon ki table ko hi 3.2 GB chahiye.

### Optimal

Fraction ka upar wala hissa pata kheton par sum hai, jiske andar trees par sum hai. Trees ko bahar lao. Ek tree ke liye andar ka sum khet `i` ke leaf mein pata readings ka total hai, jo wahan sabke liye ek hi hai. Isliye har leaf ko ek jagah number do, grouped sum se readings aur ginti leaf ke hisaab se jodo, aur totals kheton ko wapas bhejo. Saare trees ke baad upar ko neeche se bhaag do, aur jahan neeche 0 ho wahan saada mean lo.

## Code likho

Input padho, `fill_gaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B · (n log n + n · d)) hai aur extra space O(n · d) hai.

Aam galti: Har tree ke andar bhaag dena. Tab ek pata khet wala leaf pachaas wale leaf jitna weight pa jaata hai.

**Jab weight khud ek sum ho, to table banane se pehle sums ka kram badlo.**
