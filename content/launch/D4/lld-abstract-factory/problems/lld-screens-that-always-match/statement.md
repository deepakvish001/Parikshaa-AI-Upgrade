**Write the classes `LightTheme`, `DarkTheme` and `Screen`**, so that the buttons and menus of one screen always belong to the same theme.

Three interfaces are given:

- `Button`: `press()` and `draw()`. A press switches the button on, the next press switches it off. A new button is off.
- `Menu`: `add(item)` and `draw()`. Items stay in the order of adding.
- `Theme`: `makeButton(label)` and `makeMenu()`. Each call returns a **new** widget.

What `draw()` returns for a button `save` and a menu with `cut` and `copy`:

- `LightTheme()`: button off `[save]`, on `[save*]`; menu `[cut|copy]`, empty menu `[]`.
- `DarkTheme()`: button off `#save#`, on `##save##`; menu `#cut#copy#`, empty menu `#`.

`Screen(theme)` starts empty:

- `addButton(label)` and `addMenu()` put a new widget at the end of the screen. **The screen asks its theme for each widget exactly once, when the widget is added.**
- `addItem(item)` adds to the menu that was added last. It returns true, or false when the screen has no menu.
- `press(label)` presses the **first** button added with this label. It returns true, or false when there is none.
- `show()` returns the list of all `draw()` texts, in the order of adding.

Many screens can be open together, and they may share one theme object. The program also has a theme of its own, `PaperTheme`, and hands it to your `Screen`.

You also write the button and menu classes that your themes make; their names are up to you. In Python the methods are `make_button`, `make_menu`, `add_button`, `add_menu` and `add_item`.
