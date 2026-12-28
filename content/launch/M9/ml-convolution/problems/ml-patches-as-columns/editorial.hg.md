## Samasya

**Saare patches ko columns banao, layer ko ek product se nikaalo, aur gino ki har pixel kitni baar kaam aaya.**

```text
Input                 Output
1                     4 2
1 1 2 3 1 2 2 1 0 1   2 3 5 9
1 2 3 4 5 9           6.00 3.00
1 0 0 -1              1 2 1
10                    1 2 1
1
```

Do patches `1 2 4 5` aur `2 3 5 9` hain; photo ka beech ka column dono mein hai, isliye uska count 2 hai.

## Samasya samjho

- Column ke andar ka kram flatten kiye kernel ke kram jaisa hona chahiye.
- Border ke zeros `cols` mein hain par `counts` mein nahi.
- `counts` ek photo ka hai, `N` chahe jo ho.

> **Note:** Asli libraries aise hi chalti hain kyunki kisi bhi computer par matrix product sabse achhe se tune kiya hua code hai. Keemat memory hai: ek pixel apne upar ki har window ke liye ek baar rakha jaata hai.

## Hal tak pahuncho

### Example 1: chaar pixels ki ek row

Pixels `2 7 1 8` aur kernel `1 3` lo, bias 0. Columns `2 7`, `7 1`, `1 8` hain. Product 2 + 21 = 23, 7 + 3 = 10 aur 1 + 24 = 25 deta hai. Counts 1, 2, 2, 1 hain, jinka sum 6 hai, yaani table ka size.

**Kyun ye example?** Ye itna chhota hai ki counts ka sum table ke size ke barabar dikh jaata hai.

### Brute force

Photos, kernels, jagahon aur kernel cells par loop chalao. Sabse bade test mein lagbhag 49 million guna hain: seedhe loop mein kai seconds, ek matrix product mein bas ek pal.

### Optimal

Padded photo ko ek lambi row ki tarah padho. Window ki jagah ki ek start position hai aur kernel cell ka ek offset, isliye `offset + start` ki table mein har position hai. Usse saari photos aur channels se ek saath uthao. Axes ko channel, cell, photo, jagah ke kram mein lao aur reshape karo. Kernels ko, har row mein ek, is table se guna karo. Product ka pehla axis kernel hai, isliye badalne se pehle `(M, N, oh, ow)` mein reshape karo. Table ki positions ginne se cover milta hai.

## Code likho

Input padho, `layer_by_columns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N M oh ow C kh kw) hai, ek hi matrix product mein, aur extra space O(C kh kw N oh ow) hai.

Aam galti: Photos aur kernels ko reshape se badalna. Reshape usi sequence ko dobara kaatta hai; axes ghumane ke liye transpose chahiye.

**Position table ek baar banao; uthana, guna karna aur ginna sab usi se nikalta hai.**
