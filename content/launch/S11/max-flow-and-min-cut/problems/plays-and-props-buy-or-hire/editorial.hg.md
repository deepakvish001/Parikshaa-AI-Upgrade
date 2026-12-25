## Samasya

**Plays chuno, aur har zaruri prop ko kharido ya kiraye par lo, taaki profit sabse bada ho.**

```text
Input    Output
3 2 4    8
10 8 3
9 20
1 1 6
2 1 6
2 2 1
3 2 5
```

Play 1 aur 2 se 18 milte hain. Prop 1 kharidna 9 ka hai, jo 6-6 ke do kiraye se sasta hai. Prop 2 ek baar 1 me kiraye par milta hai, 20 se bahut sasta. Play 3 ki fee uske kiraye se kam hai, to wo chhod dete hain.

## Samasya samjho

- Kharida hua prop saare liye gaye plays me chalta hai.
- Kiraya har us play ke liye alag lagta hai jo prop use karta hai.
- Kuch na lene par profit 0 hai.

> **Note:** Totals 32 bits se bade ho jaate hain.

## Hal tak pahuncho

### Example 1: plays jo saath me hi faayda dete hain

Teen plays 4-4 dete hain aur teeno ko ek sinhasan chahiye jo 9 ka hai, kiraya 100. Ek play se 4 - 9, do se 8 - 9, aur teeno se 12 - 9 = 3. To jawab 3 hai.

**Kyun ye example?** Koi play akela lene layak nahi, isliye ek-ek karke chunne se kuch nahi milta.

### Brute force

Plays ka har set try karo aur har prop ke liye sasta tareeka lo. Ye 2^150 sets hain.

### Optimal

Saari fees ke mukable nuksan gino. Har play ya to liya jaata hai ya apni fee chhodta hai. Har prop ya to kharida jaata hai ya nahi. Liye gaye play ki zarurat jiska prop nahi kharida, uska kiraya lagta hai. Ye ek cut hai: source se play tak capacity fee, play se prop tak capacity hire, aur prop se sink tak capacity price. Source side ka play liya gaya, source side ka prop kharida gaya. Sabse chhota cut sabse chhota nuksan hai, to profit fees ka total minus maximum flow.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:plays-and-props-buy-or-hire-run]]

Time complexity O(max flow on n + m nodes and n + m + k edges) hai aur extra space O(n + m + k) hai.

Aam galti: pehle props ka faisla karna aur baad me plays ka. Dono faisle ek doosre par tike hain.

**Jab zarurat ko kisi keemat par chhoda ja sakta ho, to edge ko infinity ki jagah wahi keemat do.**
