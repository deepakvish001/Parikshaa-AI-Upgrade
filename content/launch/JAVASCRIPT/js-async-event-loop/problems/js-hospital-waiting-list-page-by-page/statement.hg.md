**`async function* waitingList(getPage)` likho**, jo pages wali list se patient names yield kare. `getPage(i)` `{ names, more }` ka promise deta hai: page `i` (pages `0, 1, 2, ...` hain) ke names bulane ke order mein, aur kya agla page hai.

- Names ek ek karke yield karo, page ke baad page.
- Page **tabhi maango jab usme se naam chahiye ho**: page `i + 1` tabhi fetch ho jab reader page `i` se zyada naam maange.
- Kisi page par koi naam na ho aur `more` `true` ho sakta hai. Agle page par jao.
- `more` `false` wale page ke baad khatam karo.

Function ke aas paas ka program likha hua hai. Har doctor ke liye wo naya generator banata hai, `for await` se zyada se zyada `k` naam padhta hai, phir ruk jaata hai.
