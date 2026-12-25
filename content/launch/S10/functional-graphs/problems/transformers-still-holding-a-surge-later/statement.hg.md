Board ke `n` transformer wale network par toofan aata hai. Transformer `i` ke paas jo bhi hai wo use transformer `to[i]` ko bhej deta hai (ye khud `i` bhi ho sakta hai).

Minute `0` par **har** transformer me ek surge hai. Har minute saare surge ek saath chalte hain, har ek apne transformer `i` se `to[i]` par. Ek hi transformer par pahunche surge jud kar ek ho jaate hain.

Tumhe `q` sawaal milte hain. **Har number `k` ke liye batao ki minute `k` par kitne transformers me surge hai.**

Function `liveTransformers(n, to, ks)` likho (Python aur C me: `live_transformers`) jo har sawaal ka jawab usi kram me lautaye.
