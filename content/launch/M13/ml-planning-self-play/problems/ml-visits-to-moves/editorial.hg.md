## Samasya

**Legal chaalon par pehle andaaze mein noise milao, aur search ki ginti ko diye gaye temperature par chance mein badlo.**

```text
Input             Output
1                 0.562500 0.218750 0.000000 0.218750
2 4 0.25          0.325000 0.275000 0.225000 0.175000
1 0.5             0.500000 0.166667 0.000000 0.333333
0.5 0.1 0.2 0.2   0.642857 0.071429 0.000000 0.285714
0.4 0.3 0.2 0.1
0.3 0.4 0.2 0.1
0.1 0.2 0.3 0.4
1 1 0 1
1 1 1 1
30 10 0 20
9 3 0 6
```

Board 1 ki ek chaal illegal hai, isliye andaaza aur noise dono milne se pehle 0.8 se baante jaate hain. Uska temperature 1 hai, to 60 baar dekhne ke seedhe hisse milte hain.

## Samasya samjho

- Andaaza aur noise alag alag saaf hote hain, phir milte hain.
- Har board ka apna temperature hai.
- Jis board par kuch nahi dekha gaya, wo apne mile hue andaaze par laut aata hai.

> **Note:** Sabse upar ka noise training mein program ko jigyasu rakhta hai. Asli match mein `eps` 0 aur temperature 0 rakhte hain.

## Hal tak pahuncho

### Example 1: teen chaalon wala board

Ginti 8, 4 aur 0 hai. Temperature 1 par chance 2/3, 1/3 aur 0 hain. 0.5 par 1 aur 0.5 ke square 1 aur 0.25 hain, isliye chance 0.8, 0.2 aur 0. Temperature 0 par pehli chaal sab le jaati hai.

**Kyun ye example?** Temperature girne par wahi ginti zyada pakki hoti jaati hai, aur aakhri kadam baaki sab ki limit hai.

### Brute force

Boards aur chaalon par loop chalao. Ginti ko pehle sabse badi se baanto to ye sahi hai, aur yahan itna tez kaafi hai; arrays ke saath wahi steps chhote likhe jaate hain.

### Optimal

Illegal jagah 0 karo, har row ko uske sum se baanto, aur jahan sum 0 ho wahan barabar hisse lo. Phir milao. Chance ke liye dekhi gayi chaalon par `(log N - log max N) / tau` lo; sabse badi value 0 hai, isliye `exp` overflow nahi kar sakta. Temperature 0 wali rows aur bina dekhi rows masks se chuno, phir row sums se baanto.

## Code likho

Input padho, `root_policy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B * A) hai aur extra space O(B * A) hai.

Aam galti: `N ** (1 / tau)` seedha nikalna. Ek million ki power 10,000 infinity hai, aur infinity ko infinity se baanto to number nahi milta.

**Pehle sabse badi se compare karo, power baad mein lo.**
