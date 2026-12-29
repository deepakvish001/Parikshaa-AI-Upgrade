**Class `WorkerBook` likho**, jo har worker ka record hamesha rakhe, unka bhi jo chhod chuke hain.

Ek staffing agency ke app ne kaam chhodne par ek cook ka record delete kar diya. Phir auditor ko duty sheets par naam nahi mila, aur cook wapas aayi to app use jaanta nahi tha.

- `joined(code, name)`: worker ab se kaam karta hai, is `name` se. Kabhi na dekhe code ke liye `"new"` return karo, chhod chuke worker ke liye `"back"`, pehle se kaam kar rahe worker ke liye `"known"`. Naam har baar update hota hai.
- `left(code, day)`: worker ne `day` ko chhoda. `True` return karo. Wo pehle hi chhod chuka ho, ya code kabhi dekha na ho, to kuch mat badlo aur `False` return karo.
- `working()`: abhi kaam karne walon ke codes ki sorted list.
- `name_of(code)`: aakhri naam jo hum jaante hain, **chhod chuke worker ka bhi**; kabhi na dekhe code ke liye `None`.
- `left_on(code)`: jis din worker ne chhoda; abhi kaam kar raha ho ya kabhi dekha na ho to `None`.

Ek hi message do baar aa sakta hai. Pehle `left` ka din hi sahi hai.
