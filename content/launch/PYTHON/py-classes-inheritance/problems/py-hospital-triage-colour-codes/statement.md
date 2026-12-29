Write the patient colour codes of a hospital as an enumeration.

**Write `Triage` as an enumeration** with the members `RED`, `YELLOW`, `GREEN`, `BLUE`, in this order, with values 1 to 4 (the codes 1, 2, 3, 4). `RED` is the most urgent.

- `CRITICAL` is a second name for `RED`, not a fifth colour.
- `member.step_up()` returns the colour one step more urgent. `RED` stays `RED`.

The program around it uses `Triage[name]`, `Triage(code)`, loops over `Triage`, and uses members as dictionary keys.
