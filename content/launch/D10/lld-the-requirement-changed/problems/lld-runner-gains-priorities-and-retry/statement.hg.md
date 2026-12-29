**Chalte hue `Runner` mein priority, retry aur pause jodo**, aur retry ke do plans likho, `FixedRetry` aur `DoublingRetry`. Tumhare editor ka code jobs ko ek ek karke, aane ke kram mein, pehle se chalata hai.

Do interfaces diye hue hain. `Job` mein `run(attempt)` hai: kaam karta hai aur safal ho to `true` deta hai; is job ke pehle run ke liye `attempt` 1 hai, phir 2, 3 aur aage. `RetryPlan` mein `waitAfter(attempt)` hai: ye attempt fail hone ke baad kitne ticks rukna hai, ya `-1` matlab chhod do.

- `FixedRetry(times, wait)`: pehle `times` attempts mein har ek ke baad `wait` ticks ruko, phir chhod do.
- `DoublingRetry(times, first)`: wahi, par attempt 1 ke baad wait `first` hai aur har attempt ke saath double hota hai.

**Ek plan object kai jobs ke kaam aa sakta hai.** Program ke paas apna ek plan hai, `ZigzagRetry`.

`Runner()` ke paas ek clock hai jo 0 se shuru hoti hai. Threads ki zaroorat nahi.

- `submit(id, job, priority, plan)` `false` deta hai jab id kabhi bhi istemal hui ho. Job agle tick se chal sakta hai.
- `tick()` clock ko 1 badhata hai, phir **zyada se zyada ek** aisa job chalata hai jo chal sakta ho: sabse badi priority pehle, barabar walon mein jo pehle submit hua, retry ho tab bhi. Wo job ki id deta hai, ya khaali text. Jab attempt clock `t` par fail ho aur plan `w` wait kahe, to job clock `t + 1 + w` se phir chal sakta hai.
- `pause(id)` ek job ko chalne se rokta hai; `false` jab wo unknown ho, khatam ho ya pehle se paused ho. `resume(id)` ise khatam karta hai; `false` jab job paused na ho. Paused job ka waiting time chalta rehta hai.
- `pauseAll()` runner ko rokta hai, `resumeAll()` chalata hai; `false` jab wo pehle se waisa ho. Ruka ho to `tick()` clock badhata hai aur kuch nahi chalata. `pause` se ruke jobs `resumeAll()` ke baad bhi paused rehte hain.
- `state(id)` pehla word deta hai jo sahi baithe: `unknown`, `done`, `failed` (chhod diya), `paused` (`pause` se), `waiting` (agle tick par abhi nahi chal sakta), `ready`.
- `ready()` un saare jobs ki ids deta hai jo `ready` state mein hain, chalne ke kram mein, runner ruka ho tab bhi.

Job chalte waqt runner par `submit` call kar sakta hai.

Python mein methods ke naam `wait_after`, `pause_all` aur `resume_all` hain.
