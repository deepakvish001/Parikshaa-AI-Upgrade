Agent ka loop likho: model ko call karo, jo tools wo maange unhe chalao, aur answer par ya step limit par ruko.

Ek tour operator ka agent ek hi request par raat bhar chala aur aise tents hold kiye jo kisi ko nahi chahiye the. Ek aur customer ko plan ki jagah khaali message mila.

**`plan_trip(model, tools, request, max_steps)` likho.** Chat ko ek list mein rakho. Wo `{"role": "customer", "text": request}` se shuru hoti hai.

Ek **step** matlab `model.reply(chat)` ki ek call. Ye inme se ek tarah ka dict lautata hai:

- `{"answer": text}`: plan taiyaar hai. `{"answer": text, "steps": steps so far, "why": "done"}` **return karo**.
- `{"tool": name, "args": {...}}`: `tools.run(name, args)` chalao, jo ek result lautata hai. Phir chat mein do messages jodo: `{"role": "model", "reply": the reply}` aur `{"role": "tool", "result": the result}`.
- Baaki sab **kuch nahi** hai: aisa dict jisme na `answer` hai na `tool`, ya aisa `answer` jo khaali hai ya sirf spaces hai. `{"role": "model", "reply": the reply}` aur `{"role": "system", "text": "Call a tool or give the answer."}` jodo. Step phir bhi gina jaata hai.

Agar `max_steps` steps mein answer na aaye, to `{"answer": None, "steps": max_steps, "why": "limit"}` **return karo**.

**Aakhri** step mein model jo tool maange wo nahi chalta.
