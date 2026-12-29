**Write the classes `TurnOn`, `TurnOff` and `Remote`**, so that any button of a remote can hold any action.

Two interfaces are given. `Lamp` has `on()` and `off()`. `Command` has one method, `run()`, which does the action.

- `TurnOn(lamp)`: a command. Each `run()` calls `lamp.on()` once.
- `TurnOff(lamp)`: a command. Each `run()` calls `lamp.off()` once.
- `Remote(size)`: has the buttons `1` to `size`, all empty at first.
  - `program(button, command)` puts the command on the button and returns `true`. A command that was there before is replaced. If the remote has no such button, it returns `false` and nothing changes.
  - `press(button)` runs the command on the button once and returns `true`. If the button is empty or does not exist, it returns `false`.

Putting a command on a button does not run it. A command stays on its button, so it can be pressed again and again.

The program around your classes has a third command of its own, `Louder`, and puts it on your buttons too. It also uses two remotes at the same time. The lamps write every call into a diary, and the program prints it.
