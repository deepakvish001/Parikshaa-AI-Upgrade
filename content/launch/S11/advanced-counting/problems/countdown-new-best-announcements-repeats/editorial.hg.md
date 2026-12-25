## Samasya

**Rating ke wo alag kram gino jinme theek k gaane apne se pehle wale sabko haraate hain.**

```text
Input       Output
5 2         26
1 3 1 4 2
```

Sample 1 me ratings 1, 3, 1, 4, 2 hain aur 2 shouts chahiye. Ratings ko 4 se 1 tak jodne par aise 26 kram milte hain.

## Samasya samjho

- Sirf ratings ki list matter karti hai, to barabar parchiyan ek jaisi hain.
- Shout ke liye strictly badi rating chahiye.
- Har rating ke zyada se zyada ek gaane par shout ho sakta hai.

> **Note:** Shouts ki ginti alag ratings ki ginti se zyada nahi ho sakti.

## Hal tak pahuncho

### Example 1: ek badi rating aur do chhoti

Ratings 5, 2, 2 aur k = 2 lo. Pehle 5 rakho: ek kram, ek shout. Phir do 2 jodo. Aage aane ka matlab kram 2 se shuru ho: C(2,1) = 2 tareeke. To do kram, 2 2 5 aur 2 5 2, me do shout hain.

**Kyun ye example?** Do barabar chhote gaane dikhate hain ki unme se sirf ek par shout ho sakta hai.

### Brute force

Saare kram banao aur gino. 12 parchiyon par hi 479 million kram hain.

### Optimal

Neeche wale gaane upar walon ke shouts nahi badalte, to ratings ko badi se chhoti ki taraf jodo. c barabar gaane m rakhe hue gaanon me C(m+c, c) tareekon se milte hain. Naya gaana sabse aage ho to ek shout, aur koi doosra naya gaana shout nahi paata, kyunki aage wala uske barabar hai. Ye C(m+c-1, c-1) tareekon me hota hai; baaki C(m+c-1, c) me koi shout nahi judta. ways[s] rakho aur har group par update karo.

## Code likho

Input padho, `countOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:countdown-new-best-announcemen-run]]

Time complexity O(n · k) hai aur extra space O(n) hai.

Aam galti: barabar parchiyon ko alag maanna, ya har chhoti copy ko apna shout dena.

**Upar se neeche daalo, to sirf aage wali jagah ginti badalti hai.**
