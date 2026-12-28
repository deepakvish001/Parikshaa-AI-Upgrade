## Samasya

**Clicks se jagah ka asar hatao, phir kal ki do feeds ko milao.**

```text
Input             Output
1                 1.000000 0.500000 0.125000
3 4 8 3           0 1 3
9 7               1 2 3
4 1               1.277778 1.611111
0 0 0 1 1 2 2 2
1 1 1 2 2 3 3 3
1 1 0 1 0 0 1 0
```

Card 0 plain clicks mein sirf isliye aage hai ki wo upar tha; fair weights se card 1 aur 2 usse aage nikalte hain.

## Samasya samjho

- Looks judte jaate hain: jagah 3 ka 2 se ratio, guna jagah 2 ka 1 se ratio.
- Weight sirf clicks ko badalta hai; dikhne ki ginti waisi hi rehti hai.
- Dono feeds `fair` scores se parkhi jaati hain, warna plain wali apni hi copy khud jaanchti.

> **Note:** Asli app mein plain feed kal ka log bhi likhti hai, isliye galti har din badhti hai.

## Hal tak pahuncho

### Example 1: do cards

Looks 1 aur 0.25 hain. Card A upar 100 views mein 30 clicks paata hai: plain 0.3, fair 0.3. Card B jagah 2 par 100 mein 15 paata hai: plain 0.15, par har click 4 gina jaata hai, isliye fair 0.6. B ko upar hona chahiye.

**Kyun ye example?** Aadhe clicks ka matlab doguni pasand ho sakta hai.

### Brute force

Har card ke liye poora log padho. 500 cards aur 60,000 rows par ye plain Python ke 30 million steps hain.

### Optimal

`np.cumprod` ratios ko looks mein badalta hai. Har row ko ek index step se apni jagah ka weight milta hai, aur `np.bincount` har card ke clicks aur weight wale clicks jodta hai. Dikhne ki ginti se bhaag do, na dikhe cards mein average bharo, round karo, aur negative score par stable sort lagao taaki barabari mein chhota number pehle rahe.

## Code likho

Input padho, `next_feed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m log m) hai aur extra space O(n + m) hai.

Aam galti: `s[card] += w` likhna. NumPy har card ki purani value ek hi baar padhta hai, isliye kai clicks mein se sirf aakhri bachta hai.

**Click card aur jagah dono ke baare mein batata hai; yakeen karne se pehle jagah ko nikaal do.**
