## Samasya

**Naye gaonon ke gharon ke liye kai taiyaar models ko milao, jab zyadatar models apne training wale gaon yaad rakhte hain.**

```text
Input                        Output
1                            44.4383 35.5768 46.6869 36.9227 55.8439 45.3929 67.4089 47.6997
15 1 8 4 16 8
0 1 0 0 0 0 1 0
0 1 0 0 0 0 1 0
0 1 0 0 0 0 1 0
0 0 0 0 1 0 1 0
1 40.3 48.8 42.0 42.4 47.9
2 48.3 45.9 45.7 53.1 42.6
3 40.1 38.4 40.3 45.0 33.5
4 42.5 42.4 49.1 46.8 47.8
5 42.5 39.4 38.0 40.5 42.8
6 47.6 45.9 51.1 43.9 52.4
7 45.8 50.4 45.7 42.6 45.2
8 34.0 31.6 32.5 26.5 26.9
1 52.9 57.3 46.2 51.8 60.3
5 49.4 48.8 49.9 51.9 50.3
5 36.6 36.7 34.3 37.1 36.7
5 41.0 42.1 38.5 34.3 42.0
5 40.0 42.7 37.7 40.4 42.3
1 54.1 58.4 50.7 51.6 59.3
8 48.3 46.3 53.7 50.6 40.7
4 46.9 51.6 47.4 43.4 53.8
9 48.1 39.1 46.0 36.2
10 33.6 38.1 36.0 40.7
11 50.4 45.2 44.0 38.3
12 39.9 38.0 31.0 43.3
13 57.1 56.4 54.4 51.1
14 46.2 43.8 45.7 52.5
15 69.8 65.2 67.4 60.7
16 47.3 42.9 53.3 55.6
```

Mix ka score 2.8 se kam hai kyunki jo model apne gaon yaad rakhta hai use lagbhag koi weight nahi milta.

## Samasya samjho

- `trained` har model ke liye batata hai ki kaunsi purani rows uski sachchi pareeksha hain.
- Naya gaon har model ke liye naya hai, isliye sirf aisi rows ginti mein aati hain.
- Ek jaisa jhukaav naapa aur hataya ja sakta hai.

> **Note:** Yaad rakhne wale models naye gaon mein ek hi taraf galat hote hain, kyunki unhone ek hi rows se seekha. Isiliye seedha mean unki galtiyon ko nahi dhota.

## Hal tak pahuncho

### Example 1: do models, do gaon

Model A ka error jaane hue gaon mein 1 hai aur anjaan gaon mein 7. Model B ka dono mein 4. Dono gaon barabar hon to A ka mean squared error 25 hai aur B ka 16; das mein se nau rows jaane hue gaon ki hon to A ka 5.8 hai aur wo sabse achha dikhta hai. Sachchi rows par A ka 49 hai aur B ka 16. 1/49 ka square aur 1/16 ka square weights lene par A ki awaaz lagbhag 10 percent rehti hai.

**Kyun ye example?** Isse dikhta hai ki jaane hue gaonon ka hissa tay karta hai ki kaun achha dikhega, jabki models mein kuch nahi badla.

### Brute force

Sachchi rows par sabse kam error wale teen models dhoondo, unka jhukaav hatao aur average lo. Itne se hi bar tak pahunch jaate hain.

### Optimal

Ek table banao jo wahan true ho jahan model ne row ka gaon nahi dekha tha. Usse ek array operation har model ka jhukaav deta hai aur doosra uska mean squared error. Alag alag galtiyon ko milane ke liye squared error ka ulta sabse achha weight hai. Yahan yaad rakhne wale models ki galtiyan saanjhi bhi hain, isliye unhe zyada dabao: us value ke square ka ulta. Jis model ne har gaon dekha hai uski koi sachchi row nahi, use weight 0 milta hai.

## Code likho

Input padho, `blend_for_new_villages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) k) hai aur extra space O(n k) hai.

Aam galti: Saari purani rows par least squares se weights fit karna. Wahan fit shandaar hota hai aur aage wahi models aa jaate hain jo yaad rakhte hain.

**Model ko waise hi parkho jaise wo istemaal hoga: un groups par jinse wo kabhi nahi mila.**
