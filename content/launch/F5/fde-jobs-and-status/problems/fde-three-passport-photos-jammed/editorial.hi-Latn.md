## Idea

240 prints ka job ek cheez nahi jo ya to ho ya fail ho. Wo 240 chhoti cheezein hain, aur har ek ka apna haal hai. Starter un sabke liye ek hi number rakhta hai; kuch bigadte hi wo bata nahi sakta ki **kaunsi** photo. Isliye har photo ko apna record do: kitni koshish, nikli ya nahi, aakhri error. State, numbers aur fail ki list phir inhi records se padhi jaati hai, aur "dobara" unpar ek filter hai.

## Ek-ek kadam

**1. Ek photo ka ek `try`.** `catch` loop ke andar hai. Wo dikkat likh leta hai aur loop aage chalta hai.

**2. Dono daur ke liye ek function.** Pehla daur aur retry ek hi kaam karte hain, bas photos alag hain:

```js
run(job, job.parts);
run(job, job.parts.filter(canTryAgain));
```

**3. Fail hone ke do tareeke.** Jam nikal jaata hai. Kharab file kharab hi rehti hai: use dobara chhaapna paper aur samay kharch karta hai aur agent ko jhoothi ummeed deta hai. Ye sirf machine jaanti hai, isliye uska `passing` photo ke saath rakhna padta hai.

**4. Koshish ka ant.** Ek hi photo par teen jam ke baad gadbad kuch aur hai, aur kisi insaan ko dekhna chahiye. Limit na ho to koi raat bhar button dabata rahega.

**5. Pehle daur ke saath doosra nahi.** Do log saath me Retry dabate hain. `run` apne pehle `await` se pehle `working` likh deta hai, isliye doosra use dekh leta hai aur `409` paata hai.

## Aam galtiyan

- Retry ke liye naya job: tab agent ke paas do job hain, dono me aadha sach.
- Retry shuru hote hi `failed` khaali kar dena. Photo jab tak nikli nahi, wo fail hi hai.

## Customer se kya kahein

"Kal se ek jam par ek print jaayega, 240 nahi. List me dikhta hai kya baaki hai aur kyun. Jahan `File is damaged` likha ho, wo photo dobara bhejiye; use hum yahan theek nahi kar sakte."

## Poora solution

[[code-tabs]]
