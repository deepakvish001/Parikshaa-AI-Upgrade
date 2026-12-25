## Samasya

**Har khet aur har fasal se kitni kamaai hui?**

```text
Input   Output
1       80 50
2 2     50 80
2 3
3 1
10 20
10 20
```

Har lot ki rakam khet 1 ke liye `20 60` aur khet 2 ke liye `30 20` hai. Rows ka jod `80` aur `50`; columns ka `50` aur `80`.

## Samasya samjho

- `bags` aur `rate` ka shape same hai, aur cell `(i, j)` sirf cell `(i, j)` ke saath jaata hai.
- Wahi paisa do tarah se jodte hain: khet se aur fasal se.

> **Note:** dono jawabon ka grand total hamesha barabar hota hai, ek jaldi check.

## Hal tak pahuncho

### Example 1: do khet, teen fasalein

Khet 1 mein boriyan `2 1 0`, daam `5 6 7`, to lots `10 6 0` kamaate hain. Khet 2 mein boriyan `0 3 1`, daam `4 2 9`, kamaai `0 6 9`. Rows jodo to khet `16 15`. Columns jodo to fasal `10 12 9`.

**Kyun ye example?** table square nahi hai, isliye rows aur columns gadbad nahi ho sakte.

### Brute force

Har cell par loop chalao, ek baar guna karo, aur ek khet total aur ek fasal total mein jodo. Sahi hai, bas Python mein dheema.

### Optimal

`np.einsum` axes ko letters se naam deta hai. Dono inputs `ij` hain, to matching cells guna hote hain. `->` ke baad jo letter nahi, us par jod ho jaata hai: `ij,ij->i` fasalon par jodkar har khet ki ek value chhodta hai, aur `ij,ij->j` kheton par jodkar har fasal ki. Yahi jawab `(bags * rate).sum(axis=1)` aur `.sum(axis=0)` bhi hain. Matrix product `bags @ rate.T` khet ko khet se jodta, jiska matlab alag hai.

## Code likho

Input padho, `earnings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f * c) hai aur extra space O(f + c) hai.

Aam galti: `ij,ji` likhna, jo doosri table palat deta hai aur square na hone par shape error se rukta hai.

**`einsum` mein wahi letter rakho jiske liye ek jawab chahiye.**
